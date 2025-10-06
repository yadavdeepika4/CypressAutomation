describe('Re-registration Test', () => {
  let testData;

  before(() => {
    cy.fixture('registrationtestdata').then((data) => {
      testData = data;
    });
  });

  it('should show error when trying to register with existing username', () => {
    // Visit the base URL using relative path (now that baseUrl is configured)
    cy.visit('/index.htm');
    
    // Click on register link
    cy.get('#loginPanel > :nth-child(3) > a').click();
    
    // Fill out registration form with existing user data
    cy.get("input[id='customer\\.firstName']").type(testData.existingUser.firstName);
    cy.get("input[id='customer\\.lastName']").type(testData.existingUser.lastName);
    cy.get("input[id='customer\\.address\\.street']").type(testData.existingUser.address.street);
    cy.get("input[id='customer\\.address\\.city']").type(testData.existingUser.address.city);
    cy.get("input[id='customer\\.address\\.state']").type(testData.existingUser.address.state);
    cy.get("input[id='customer\\.address\\.zipCode']").type(testData.existingUser.address.zipCode);
    cy.get("input[id='customer\\.phoneNumber']").type(testData.existingUser.phoneNumber);
    cy.get("input[id='customer\\.ssn']").type(testData.existingUser.ssn);
    cy.get("input[id='customer\\.username']").type(testData.existingUser.username);
    cy.get("input[id='customer\\.password']").type(testData.existingUser.password);
    cy.get("input[id='repeatedPassword']").type(testData.existingUser.password);
    
    
    // Submit the registration form
    cy.get("input.button[value='Register']").click();
    
    // Verify that the appropriate error message is displayed
    cy.get('span#customer\\.username\\.errors').should('have.text', testData.messages.usernameExistsError);
  });
})