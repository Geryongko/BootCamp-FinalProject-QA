# Project 3 – Cypress UI Automation (BDD + Page Object Model)

Automated, read-only UI tests for three Project 1 OrangeHRM features: Login,
PIM employee search, and Admin user search. The Gherkin scenarios are copied
from `FinalProject1/` without changing their scenario intent.

## Requirements

- Node.js 18 or newer and npm
- Network access to <https://opensource-demo.orangehrmlive.com/>
- Cypress-supported desktop browser (the default headless Electron browser is
  installed with Cypress)

## Install and run

From the repository root:

```powershell
cd FinalProject3
npm install
npx cypress install
$env:CYPRESS_DEMO_USERNAME = "Admin"
$env:CYPRESS_DEMO_PASSWORD = "admin123"
npm test
```

The public demo credentials are defaults embedded in the Project 1 login
scenario. The PIM and Admin scenarios use the same credentials by default.
Set `CYPRESS_DEMO_USERNAME` and `CYPRESS_DEMO_PASSWORD` to override the values
at runtime; the password is not logged when Cypress types it. Do not use
personal or production credentials against the public demo.

To open Cypress interactively, run `npm run test:headed` from this folder.

## Project structure

```text
FinalProject3/
├── features/                 # Project 1 Gherkin features automated here
├── pages/                    # Page Object Model classes for OrangeHRM screens
├── step_definitions/         # Cucumber Given/When/Then implementations
├── support/e2e.js            # Reporter registration, screenshots, cleanup
├── cypress.config.js         # Cypress, Cucumber, base URL, and report setup
├── reports/                  # Generated HTML and JSON run reports
└── cypress/screenshots/      # Generated per-scenario screenshots
```

## Run output

`npm test` writes the Mochawesome HTML report to
`reports/orangehrm-ui-automation.html`, per-feature Mochawesome JSON reports
to `reports/.jsons/`, and a screenshot after each scenario in
`cypress/screenshots/`. Before each screenshot, the hook verifies that the
document has fully loaded and the page body is visible, then waits 5 seconds
for the screen to settle. Cypress clears cookies and local storage after each
scenario, and test isolation starts each scenario with a clean browser
context. Generated screenshots and reports are kept in the repository as run
evidence; videos and installed dependencies are excluded by `.gitignore`.

Latest recorded run: 3 feature files, 6 scenarios passed, 0 failures.

## Known limitations

- This suite depends on a shared public demo. Availability, credentials,
  employee ID `0295`, and Admin account data can change without notice.
- Tests require external network access and should be rerun before relying on
  generated reports.
- The PIM empty-state scenario uses numeric ID `99999999`; the public demo
  rejects non-numeric employee IDs before it can return an empty result.
- The suite intentionally performs only login, navigation, and searches. It
  does not create, edit, or delete demo data.
