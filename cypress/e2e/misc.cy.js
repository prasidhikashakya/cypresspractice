describe('Cypress Misc Practice', () => {

  it('Types, clicks, checks, and submits forms', () => {
    cy.visit('example.cypress.io/commands/misc')
    cy.get('.misc-table').within(() => {
  // ends the current chain and yields null
  cy.contains('Cheryl').click().end()

  // queries the entire table again
  cy.contains('Charles').click()
})

cy.exec('echo Jane Lane')
  .its('stdout').should('contain', 'Jane Lane')

// we can use Cypress.platform string to
// select appropriate command
cy.log(`Platform ${Cypress.platform} architecture ${Cypress.arch}`)

if (Cypress.platform === 'win32') {
  cy.exec('print cypress.config.js')
    .its('stderr').should('be.empty')
}
else {
  cy.exec('pwd')
    // for Cypress 14 and below, use 'code' instead of 'exitCode'
    .its('exitCode').should('eq', 0)
}

cy.get('.misc-form').find('#name').click()
cy.focused().should('have.id', 'name')

cy.get('.misc-form').find('#description').click()
cy.focused().should('have.id', 'description')

cy.screenshot('my-image')

cy.wrap({foo: 'bar'})
  .should('have.property', 'foo')
  .and('include', 'bar')

  })

})
