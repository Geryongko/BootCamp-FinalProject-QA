const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const loginPage = require("../pages/login-page");
const pimEmployeeSearchPage = require("../pages/pim-employee-search-page");

Given("I am signed in as Admin", () => {
  loginPage.visit();
  loginPage.enterCredentials(
    Cypress.env("demoUsername") || "Admin",
    Cypress.env("demoPassword") || "admin123",
  );
  loginPage.submit();
  loginPage.assertDashboardDisplayed();
});

Given("I am on PIM > Employee List", () => {
  pimEmployeeSearchPage.visit();
});

When("I search for employee ID {string}", (employeeId) => {
  pimEmployeeSearchPage.searchByEmployeeId(employeeId);
});

Then("the employee list includes a record with ID {string}", (employeeId) => {
  pimEmployeeSearchPage.assertEmployeeIdDisplayed(employeeId);
});

Then("the employee list displays {string}", (message) => {
  pimEmployeeSearchPage.assertNoRecords(message);
});
