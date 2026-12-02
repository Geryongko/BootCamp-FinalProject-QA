const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const loginPage = require("../pages/login-page");

Given("I am on the OrangeHRM login page", () => {
  loginPage.visit();
});

When("I enter username {string} and password {string}", (username, password) => {
  loginPage.enterCredentials(
    Cypress.env("demoUsername") || username,
    Cypress.env("demoPassword") || password,
  );
});

When("I enter username {string} and an incorrect password", (username) => {
  loginPage.enterCredentials(
    Cypress.env("demoUsername") || username,
    "incorrect-password",
  );
});

When("I submit the login form", () => {
  loginPage.submit();
});

Then("the Dashboard page is displayed", () => {
  loginPage.assertDashboardDisplayed();
});

Then("an {string} message is displayed", (message) => {
  loginPage.assertInvalidCredentials(message);
});

Then("I remain on the login page", () => {
  loginPage.assertLoginPageDisplayed();
});
