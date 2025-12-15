/// <reference types="cypress" />

describe('Cypress Files and Fixture Practice', () => {

  // Load fixture before each test
  beforeEach(() => {
    cy.fixture('example.json').as('example')
  })

  it('Intercept API request and use fixture', function () {
  cy.intercept('GET', '**/comments/*', { fixture: 'example.json' }).as('getComment')

  cy.visit('https://example.cypress.io/commands/files')
  cy.get('.fixture-btn').click()

  cy.wait('@getComment')
    .its('response.body')
    .should('deep.equal', this.example) // safer than chaining multiple properties
})


  it('Compare fixture data using cy.fixture()', function () {
    // Access fixture data using test context (this.example)
    expect(this.example.fullName).to.eq('Robert')
    expect(this.example.number).to.eq('789456123')

    // Using cy.wrap assertion
    cy.wrap(this.example).should('deep.equal', {
      fullName: 'Robert',
      number: '789456123'
    })
  })

  it('Read and write dynamic files', () => {
    const profileData = {
      id: 123,
      name: 'Jane Doe',
      email: 'jane@example.com'
    }

    // Write a new fixture file
    cy.writeFile('cypress/fixtures/profile.json', profileData)

    // Read it back
    cy.readFile('cypress/fixtures/profile.json')
      .should('deep.equal', profileData)

    // Use cy.fixture() to access it
    cy.fixture('profile').should((profile) => {
      expect(profile.name).to.eq('Jane Doe')
      expect(profile.email).to.eq('jane@example.com')
    })
  })

  it('Write API response to a fixture dynamically', () => {
    cy.request('https://jsonplaceholder.cypress.io/users')
      .then((response) => {
        cy.writeFile('cypress/fixtures/users.json', response.body)
      })

    cy.fixture('users').should((users) => {
      expect(users[0]).to.have.property('id')
      expect(users[0]).to.have.property('name')
    })
  })

})
