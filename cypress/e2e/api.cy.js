// cypress/e2e/apiPractice.cy.js

describe('Cypress API Testing Practice', () => {

  const baseUrl = 'https://jsonplaceholder.typicode.com'

  // -----------------------
  // GET Request
  // -----------------------
  it('GET - protected route with basic auth', () => {
    cy.request({
      method: 'GET',
      url: 'https://httpbin.org/basic-auth/user/passwd',
      auth: {
        username: 'user',
        password: 'passwd'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('authenticated', true)
      expect(res.body).to.have.property('user', 'user')
    })
})

  // -----------------------
  // GET Request with query parameters
  // -----------------------
  it('GET - fetch posts by userId', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/posts`,
      qs: { userId: 1 } // Query params
    }).then((res) => {
      expect(res.status).to.eq(200)
      res.body.forEach(post => {
        expect(post.userId).to.eq(1)
      })
    })
  })

  // -----------------------
  // POST Request
  // -----------------------
  it('POST - create a new post', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/posts`,
      body: {
        title: 'My New Post',
        body: 'This is a sample post',
        userId: 1
      }
    }).then((res) => {
      expect(res.status).to.eq(201)                // Created
      expect(res.body).to.have.property('id')     // Response contains new id
      expect(res.body.title).to.eq('My New Post')
    })
  })

  // -----------------------
  // PUT Request
  // -----------------------
  it('PUT - update a post', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/posts/1`,
      body: {
        id: 1,
        title: 'Updated Post Title',
        body: 'Updated body content',
        userId: 1
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.title).to.eq('Updated Post Title')
      expect(res.body.body).to.eq('Updated body content')
    })
  })

  // -----------------------
  // PATCH Request
  // -----------------------
  it('PATCH - partially update a post', () => {
    cy.request({
      method: 'PATCH',
      url: `${baseUrl}/posts/1`,
      body: {
        title: 'Partially Updated Title'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.title).to.eq('Partially Updated Title')
    })
  })

  // -----------------------
  // DELETE Request
  // -----------------------
  it('DELETE - remove a post', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/posts/1`
    }).then((res) => {
      expect(res.status).to.eq(200)
    })
  })

  // -----------------------
  // GET Request with Authentication Example
  // -----------------------
  it('GET - protected route with basic auth', () => {
    cy.request({
      method: 'GET',
      url: 'https://httpbin.org/basic-auth/user/passwd',
      auth: {
        username: 'user',
        password: 'passwd'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('authenticated', true)
    })
  })

})
