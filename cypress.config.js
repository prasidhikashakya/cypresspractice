const { defineConfig } = require('cypress')

module.exports = defineConfig({
  // 1. ADD: The 'projectId' for Cypress Cloud/Dashboard
  projectId: "fvbpxy", 

  e2e: {
    // 2. ADD: The environment variables ('env') here, 
    // including the base URL for convenience.
    env: {
      url: "https://www.google.com/"
    },
    
    // You should also set the baseUrl for cy.visit('/')
    baseUrl: "https://www.google.com/", 
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});