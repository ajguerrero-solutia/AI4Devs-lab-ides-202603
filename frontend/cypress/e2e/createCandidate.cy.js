describe('Add candidate flow', () => {
  function typeInLabeledField(labelTextRegex, value) {
    cy.contains('.Field-label', labelTextRegex).parents('label').find('input').clear().type(value);
  }

  it('should_navigate_from_dashboard_to_create_candidate_and_show_success', () => {
    cy.intercept('POST', '**/candidates', {
      statusCode: 201,
      body: {
        id: 101,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: null,
        address: null,
      },
    }).as('createCandidate');

    cy.visit('/');
    cy.contains('button', /add candidate/i).click();

    typeInLabeledField(/first name/i, 'John');
    typeInLabeledField(/last name/i, 'Doe');
    typeInLabeledField(/^email/i, 'john.doe@example.com');

    cy.contains('button', /create candidate/i).click();

    cy.wait('@createCandidate');
    cy.contains(/candidate created/i).should('be.visible');
    cy.contains(/candidate id:\s*101/i).should('be.visible');
  });
});

