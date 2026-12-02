const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const adminUserSearchPage = require("../pages/admin-user-search-page");

Given("I am on Admin > User Management > System Users", () => {
  adminUserSearchPage.visit();
});

When("I search for username {string}", (username) => {
  adminUserSearchPage.searchByUsername(username);
});

Then(
  "the results include username {string} with role {string} and status {string}",
  (username, role, status) => {
    adminUserSearchPage.assertUserDisplayed(username, role, status);
  },
);

Then("the user table displays {string}", (message) => {
  adminUserSearchPage.assertNoRecords(message);
});
