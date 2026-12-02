require("cypress-mochawesome-reporter/register");

afterEach(function () {
  const screenshotName = this.currentTest.title.replace(/[^a-z0-9-_]/gi, "-");
  cy.document().its("readyState").should("eq", "complete");
  cy.get("body").should("be.visible");
  cy.wait(5000);
  cy.screenshot(screenshotName, { capture: "runner", overwrite: true });
  cy.clearCookies();
  cy.clearLocalStorage();
});
