import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = (__ENV.BASE_URL || 'http://127.0.0.1:8080').replace(/\/+$/, '');
const ALLOW_REMOTE = (__ENV.ALLOW_REMOTE || '').toLowerCase() === 'true';

function validateBaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch (error) {
    throw new Error('BASE_URL must be a valid HTTP(S) origin.');
  }

  if (
    (url.protocol !== 'http:' && url.protocol !== 'https:') ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('BASE_URL must be an HTTP(S) origin without credentials, path, query, or fragment.');
  }

  const hostname = url.hostname.toLowerCase();
  const isLoopback =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '[::1]';

  if (!isLoopback && (!ALLOW_REMOTE || url.protocol !== 'https:')) {
    throw new Error('Remote targets require ALLOW_REMOTE=true and an HTTPS BASE_URL.');
  }

  return value;
}

const TARGET_URL = `${validateBaseUrl(BASE_URL)}/api/v1/Authors`;
const AUTHOR = {
  id: 4444,
  idBook: 0,
  firstName: 'sdfsdfsd',
  lastName: 'sdfsd',
};

export const options = {
  vus: 20,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate==1'],
  },
};

export default function () {
  const response = http.post(TARGET_URL, JSON.stringify(AUTHOR), {
    headers: { 'Content-Type': 'application/json' },
    timeout: '5s',
    tags: { endpoint: 'post-authors' },
  });
  let payload = null;
  try {
    payload = response.json();
  } catch (error) {
    // Invalid JSON is reported by the response checks below.
  }

  check(response, {
    'POST returns HTTP 200': (res) => res.status === 200,
    'POST response is under 500 ms': (res) => res.timings.duration < 500,
    'POST response echoes the requested author': () =>
      payload !== null &&
      payload.id === AUTHOR.id &&
      payload.idBook === AUTHOR.idBook &&
      payload.firstName === AUTHOR.firstName &&
      payload.lastName === AUTHOR.lastName,
  });

  sleep(1);
}
