describe('Add candidate error handling', () => {
  function typeInLabeledField(labelTextRegex, value) {
    cy.contains('.Field-label', labelTextRegex).parents('label').find('input').clear().type(value);
  }

  it('should_show_user_friendly_message_and_preserve_input_on_server_error', () => {
    cy.intercept('POST', '**/candidates', {
      statusCode: 500,
      body: { message: 'Internal server error' },
    }).as('createCandidate');

    cy.visit('/');
    cy.contains('button', /add candidate/i).click();

    typeInLabeledField(/first name/i, 'John');
    typeInLabeledField(/last name/i, 'Doe');
    typeInLabeledField(/^email/i, 'john.doe@example.com');

    cy.contains('button', /create candidate/i).click();
    cy.wait('@createCandidate');

    cy.contains(/internal server error/i).should('be.visible');

    cy.contains('.Field-label', /first name/i).parents('label').find('input').should('have.value', 'John');
    cy.contains('.Field-label', /last name/i).parents('label').find('input').should('have.value', 'Doe');
    cy.contains('.Field-label', /^email/i).parents('label').find('input').should('have.value', 'john.doe@example.com');
  });
});

