class LoginPage {
  visit() {
    cy.visit("/web/index.php/auth/login");
    cy.get('input[name="username"]').should("be.visible");
  }

  enterCredentials(username, password) {
    cy.get('input[name="username"]').clear().type(username);
    cy.get('input[name="password"]').clear().type(password, { log: false });
  }

  submit() {
    cy.contains("button", "Login").click();
  }

  assertDashboardDisplayed() {
    cy.location("pathname").should("include", "/dashboard/index");
    cy.contains("h6", "Dashboard").should("be.visible");
  }

  assertInvalidCredentials(message) {
    cy.get(".oxd-alert-content-text").should("contain.text", message);
  }

  assertLoginPageDisplayed() {
    cy.location("pathname").should("include", "/auth/login");
    cy.get('input[name="username"]').should("be.visible");
  }
}

module.exports = new LoginPage();
