describe('Cypress Utilities Practice', () => {

  it('Types, clicks, checks, and submits forms', () => {
    cy.visit('https://example.cypress.io/utilities')
    cy.request('https://jsonplaceholder.cypress.io/users')
.then((response) => {
  let ids = Cypress._.chain(response.body).map('id').take(3).value()

  expect(ids).to.deep.eq([1, 2, 3])
})

cy.get('.utility-jquery li:first')
  .should('not.have.class', 'active')  // assert initial state
  .click()                              // click element
  .should('have.class', 'active')       // assert final state

  let waited = false

function waitOneSecond () {
  // return a promise that resolves after 1 second
  return new Cypress.Promise((resolve, reject) => {
    setTimeout(() => {
      // set waited to true
      waited = true

      // resolve with 'foo' string
      resolve('foo')
    }, 1000)
  })
}

cy.then(() =>
  // return a promise to cy.then() that
  // is awaited until it resolves
  waitOneSecond().then((str) => {
    expect(str).to.eq('foo')
    expect(waited).to.be.true
  }))


  })

})
