describe('Cypress Window Practice', () => {

  it('Types, clicks, checks, and submits forms', () => {
    cy.visit('https://example.cypress.io/commands/window')
    cy.window().should('have.property', 'top')
    cy.document().should('have.property', 'charset').and('eq', 'UTF-8')
    cy.title().should('include', 'Kitchen Sink')
  })

})
