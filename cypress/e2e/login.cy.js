describe('DemoQA Student Registration Form', () => {

    const user = {
        firstName: 'Prasidhika',
        lastName: 'Shakya',
        email: 'shakyaprasidhika@gmail.com',
        mobile: '9848853856',
        currentAddress: 'Okubahal, Mahabouddha'
    };
    
    // 💡 REQUIRED: Tell Cypress to ignore uncaught exceptions from the application.
    // This is necessary for stable testing of external sites like DemoQA.
    Cypress.on('uncaught:exception', (err, runnable) => {
        // Returning false prevents Cypress from failing the test
        // due to external, unhandled JavaScript errors.
        return false
    })

    // This hook runs before each test case
    beforeEach(() => {
        // Visits: https://demoqa.com/automation-practice-form
        // Assumes baseUrl: 'https://demoqa.com' is set in cypress.config.js
        cy.visit('/automation-practice-form')
    })

    it('Should successfully fill out and submit the registration form', () => {
        
        // 1. Fill Name and Email
        cy.get('#firstName').type(user.firstName)
        cy.get('#lastName').type(user.lastName)
        cy.get('#userEmail').type(user.email)

        // 2. Select Gender (Female)
        cy.get('label[for="gender-radio-2"]').click()

        // 3. Enter Mobile Number
        cy.get('#userNumber').type(user.mobile)

        // 4. Select Date of Birth 
        // Note: '{selectall}' ensures any existing value is cleared before typing.
        cy.get('#dateOfBirthInput').type('{selectall}31 Dec 2002{enter}') 

        // 5. Enter Subjects (Maths and Arts)
        cy.get('#subjectsInput').type('Maths{enter}') 
        cy.get('#subjectsInput').type('Arts{enter}') 

        // 6. Select Hobbies (Music)
        cy.get('label[for="hobbies-checkbox-3"]').click()

        // 7. Enter Current Address
        cy.get('#currentAddress').type(user.currentAddress)
        
        // 8. Select State (NCR)
        cy.get('#state').click()
        cy.get('#react-select-3-input').type('NCR{enter}')
        
        // 9. Select City (Delhi)
        cy.get('#city').click()
        cy.get('#react-select-4-input').type('Delhi{enter}')

        // 10. Click Submit
        cy.get('#submit').click()

        // --- ASSERTIONS (Verify Submission) ---
        // Verify the submission modal is visible and contains the success message
        cy.get('#example-modal-sizes-title-lg').should('be.visible').and('contain', 'Thanks for submitting the form')
        
        // Verify the user's name is correctly displayed in the confirmation table
        cy.get('tbody > tr').contains('Student Name').next().should('contain', `${user.firstName} ${user.lastName}`)
    })

})