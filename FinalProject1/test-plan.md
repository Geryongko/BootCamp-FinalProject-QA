# OrangeHRM BDD Test Plan

## Objective

Define readable, black-box BDD scenarios for core OrangeHRM demo behavior. These
`.feature` files are test-design deliverables; they are not a claim that the
scenarios have been automated or executed.

## Scope

The scenarios cover:

- **Login:** successful authentication and rejection of an incorrect password.
- **Admin - System Users:** finding the existing Admin account and handling a
  search with no matching user.
- **PIM - Employee List:** finding an employee by ID and handling an unknown ID.
- **Leave - Leave List:** the empty-results state and resetting search filters.

The scope is limited to read-only navigation and searches. Creating or editing
users or employees, applying for or assigning leave, and other data-changing
actions are excluded.

## Environment and assumptions

- Application: <https://opensource-demo.orangehrmlive.com/>
- Public demo credentials: username `Admin`, password `admin123`.
- The site is a shared public demo. Availability, records, and application state
  may change or be reset without notice; test data and results are not persistent
  or isolated.
- During UI inspection, the Admin System Users page showed an enabled `Admin`
  account, and the PIM Employee List showed employee ID `0295`. Confirm these
  records still exist before using those scenarios.
- The Leave List may contain no records for a given filter set. The empty-state
  scenario requires criteria that return no leave records; use currently
  available demo data when selecting the criteria.
- Use a current desktop browser with JavaScript enabled and network access to
  the public demo. Do not use the public demo for sensitive or production data.
- The invalid-password scenario makes one negative login attempt. If the demo
  introduces rate limiting or other access controls, stop rather than repeatedly
  retrying.

## Approach

Use the Gherkin scenarios as manual, black-box test cases:

1. Establish the stated page and account preconditions.
2. Exercise one user-visible action at a time: submit login, search a list, or
   reset filters.
3. Verify observable outcomes such as the destination page, an error message,
   matching row values, the `No Records Found` empty state, or restored filter
   defaults.
4. Cover both expected success paths and negative/edge conditions, including
   invalid credentials, no-match searches, and an empty leave list.
5. Keep test data read-only. Reconfirm data-dependent assumptions immediately
   before a manual run because the public demo is shared and non-persistent.

These scenarios describe expected behavior only; no destructive flow or
automated test execution against the public demo is part of this deliverable.
