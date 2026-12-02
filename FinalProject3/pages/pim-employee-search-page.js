class PimEmployeeSearchPage {
  visit() {
    cy.visit("/web/index.php/pim/viewEmployeeList");
    cy.contains("h5", "Employee Information").should("be.visible");
  }

  searchByEmployeeId(employeeId) {
    cy.contains(".oxd-input-group", "Employee Id")
      .find("input")
      .clear()
      .type(employeeId);
    cy.contains(".oxd-form button", "Search").click();
  }

  assertEmployeeIdDisplayed(employeeId) {
    cy.contains(".oxd-table-row", employeeId).should("be.visible");
  }

  assertNoRecords(message) {
    cy.contains(message).should("be.visible");
  }
}

module.exports = new PimEmployeeSearchPage();
