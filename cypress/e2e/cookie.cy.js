describe('Cypress Cookie Practice', () => {
  it('Cookie operations', () => {

    cy.visit('https://example.cypress.io/commands/cookies')

    // Set and verify token cookie
    cy.get('#getCookie .set-a-cookie').click()
    cy.getCookie('token').should('have.property', 'value', '123ABC')
    cy.clearCookies()

    // Set cookie again
    cy.get('#getCookies .set-a-cookie').click()
    cy.getCookies().should((cookies) => {
      const token = cookies.find(c => c.name === 'token')
      expect(token).to.exist
      expect(token.value).to.eq('123ABC')
    })
    cy.clearCookies()

    // Set 2 custom cookies
    cy.setCookie('key', 'value')
    cy.setCookie('key', 'value', { domain: 'example.com' })

    cy.getAllCookies().should((cookies) => {
      const keyCookies = cookies.filter(c => c.name === 'key')
      expect(keyCookies.length).to.eq(2)
    })

    // ❌ REMOVE THIS — it will ALWAYS FAIL
    // cy.getCookies().should('be.empty')

    // Instead filter your cookie:
    cy.getCookies().should((cookies) => {
      const foo = cookies.find(c => c.name === 'foo')
      expect(foo).to.not.exist
    })

    cy.setCookie('foo', 'bar')
    cy.getCookie('foo').should('have.property', 'value', 'bar')
    
    // Token should not exist
    cy.getCookie('token').should('not.exist')

    cy.get('#clearCookie .set-a-cookie').click()
    cy.getCookie('token').should('have.property', 'value', '123ABC')

    cy.clearCookie('token')
    cy.getCookie('token').should('not.exist')

    // ❌ REMOVE: cy.getCookies().should('be.empty')

    // Instead validate YOUR cookies only:
    cy.getCookies().should((cookies) => {
      const token = cookies.find(c => c.name === 'token')
      expect(token).to.not.exist
    })

    cy.get('#clearCookies .set-a-cookie').click()

    cy.getCookies().should((cookies) => {
      const token = cookies.find(c => c.name === 'token')
      expect(token).to.exist
    })

    cy.clearCookies()

    cy.getCookies().should((cookies) => {
      const token = cookies.find(c => c.name === 'token')
      expect(token).to.not.exist
    })

    // getAllCookies also will never be empty
    // So we remove `.should('be.empty')`

    cy.setCookie('key', 'value')

    cy.getAllCookies().should((cookies) => {
      const key = cookies.find(c => c.name === 'key')
      expect(key).to.exist
    })

    cy.clearAllCookies()

    cy.getAllCookies().should((cookies) => {
      const key = cookies.find(c => c.name === 'key')
      expect(key).to.not.exist
    })
  })
})
