Class RegistrationPage {

    WebLocatiors{
        firstName = "input[name='customer.firstName']"
        lastName = "input[name='customer.lastName']"
        street = "input[name='customer.address.street']"
        city = "input[name='customer.address.city']"
        state = "input[name='customer.address.state']"
        zipCode = "input[name='customer.address.zipCode']"
        phoneNumber = "input[name='customer.phoneNumber']"
        ssn = "input[name='customer.ssn']"
        username = "input[name='customer.username']"
        password = "input[name='customer.password']"
        confirmPassword = "input[name='repeatedPassword']"
        registerButton = "input.button[value='Register']"
        successMessage = "Your account was created successfully. You are now logged in."
        usernameError = "span#customer.username.errors"

    }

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
    
}