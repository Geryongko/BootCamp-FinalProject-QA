# K6 API test summary

## Scope and load profile

| Test | Method and endpoint |
| --- | --- |
| Get users | `GET /api/v1/Users` |
| Post author | `POST /api/v1/Authors` |

Both scripts use 20 VUs for a fixed 30 seconds, with a one-second pause after each request to bound the request rate to at most approximately 20 requests per second in aggregate. Requests have a five-second timeout. Each response is checked for HTTP 200 and latency below 500 ms. The aggregate thresholds are p95 response time below 500 ms, failed-request rate below 1%, and 100% passing checks.

The POST test sends `{"id":4444,"idBook":0,"firstName":"sdfsdfsd","lastName":"sdfsd"}` and checks that the response echoes those author fields.

## Results

| Metric | Threshold / reporting requirement | Result | Status |
| --- | --- | --- | --- |
| Average latency | Record observed average; no separate average threshold configured | Not measured | NOT RUN |
| p95 latency | < 500 ms | Not measured | NOT RUN |
| Failed-request rate | < 1% | Not measured | NOT RUN |
| Response checks | 100% pass | Not measured | NOT RUN |

## Interpretation

No live K6 run was performed, so average latency, error rate, and threshold outcomes are unmeasured; no performance conclusion can be drawn. Static review only. The scripts default to `http://127.0.0.1:8080`; remote origins are rejected unless `ALLOW_REMOTE=true` is explicitly supplied, and remote targets must use HTTPS. Configure a local test service before running them.
