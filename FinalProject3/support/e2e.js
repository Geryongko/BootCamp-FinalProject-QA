require("cypress-mochawesome-reporter/register");

afterEach(function () {
  const screenshotName = this.currentTest.title.replace(/[^a-z0-9-_]/gi, "-");
  cy.screenshot(screenshotName, { capture: "runner", overwrite: true });
  cy.clearCookies();
  cy.clearLocalStorage();
});
