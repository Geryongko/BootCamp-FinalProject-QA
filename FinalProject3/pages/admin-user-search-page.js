class AdminUserSearchPage {
  visit() {
    cy.visit("/web/index.php/admin/viewSystemUsers");
    cy.contains("h5", "System Users").should("be.visible");
  }

  searchByUsername(username) {
    cy.contains(".oxd-input-group", "Username")
      .find("input")
      .clear()
      .type(username);
    cy.contains(".oxd-form button", "Search").click();
  }

  assertUserDisplayed(username, role, status) {
    cy.contains(".oxd-table-row", username).should("be.visible").within(() => {
      cy.contains(".oxd-table-cell", username).should("be.visible");
      cy.contains(".oxd-table-cell", role).should("be.visible");
      cy.contains(".oxd-table-cell", status).should("be.visible");
    });
  }

  assertNoRecords(message) {
    cy.contains(message).should("be.visible");
  }
}

module.exports = new AdminUserSearchPage();
