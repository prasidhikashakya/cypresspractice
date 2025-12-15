describe('Querying Practice', () => {

  it('Practice Cypress selectors', () => {
    cy.visit('https://example.cypress.io/commands/querying')

    cy.get('.query-button')
  .contains('Save Form')
  .should('have.class', 'btn')

    cy.get('.query-form').within(() => {
  cy.get('input:first').should('have.attr', 'placeholder', 'Email')
  cy.get('input:last').should('have.attr', 'placeholder', 'Password')
})

cy.root().should('match', 'html')
cy.get('.query-ul').within(() => {
  cy.root().should('have.class', 'query-ul')
})

  cy.get('.btn.btn-large').click()
cy.get('[name=submission]').click()
  cy.get('#main').click()
cy.get('#main[role=button]').click()
  cy.contains('Submit').click()
  cy.get('[data-cy=submit]').click()
  })

})
