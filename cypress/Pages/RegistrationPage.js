import debug from "debug";

class RegistrationPage {
    
    // Web Locators
    webLocators = {
        firstName: "input[id='customer\\.firstName']",
        lastName: "input[id='customer\\.lastName']",
        street: "input[id='customer\\.address\\.street']",
        city: "input[id='customer\\.address\\.city']",
        state: "input[id='customer\\.address\\.state']",
        zipCode: "input[id='customer\\.address\\.zipCode']",
        phoneNumber: "input[id='customer\\.phoneNumber']",
        ssn: "input[id='customer\\.ssn']",
        username: "input[id='customer\\.username']",
        password: "input[id='customer\\.password']",
        confirmPassword: "input[id='repeatedPassword']",
        registerButton: "input.button[value='Register']",
        registerLink: "#loginPanel > :nth-child(3) > a",
        successMessage: "Your account was created successfully. You are now logged in.",
        usernameError: "span#customer\\.username\\.errors"
    }

    // Generate unique username by appending random test identifier
    generateUniqueUsername(baseUsername) {
        const randomNum = Math.floor(Math.random() * 100);
        return `${baseUsername}test${randomNum}`;
    }

    // Navigate to registration page
    visitRegistrationPage() {
        cy.visit('/index.htm');
        cy.get(this.webLocators.registerLink).click();
    }

    // Fill registration form with user data
    fillRegistrationForm(userData, generateRandomUsername = true) {
        const username = generateRandomUsername ? this.generateUniqueUsername(userData.username) : userData.username;
        cy.get(this.webLocators.firstName).type(userData.firstName);
        cy.get(this.webLocators.lastName).type(userData.lastName);
        cy.get(this.webLocators.street).type(userData.address.street);
        cy.get(this.webLocators.city).type(userData.address.city);
        cy.get(this.webLocators.state).type(userData.address.state);
        cy.get(this.webLocators.zipCode).type(userData.address.zipCode);
        cy.get(this.webLocators.phoneNumber).type(userData.phoneNumber);
        cy.get(this.webLocators.ssn).type(userData.ssn);
        cy.get(this.webLocators.username).type(username);
        cy.get(this.webLocators.password).type(userData.password);
        cy.get(this.webLocators.confirmPassword).type(userData.password);
    }

    // Submit registration form
    submitRegistration() {
        cy.get(this.webLocators.registerButton).click();
    }

    // Verify successful registration
    verifySuccessfulRegistration(expectedMessage) {
        cy.contains(expectedMessage).should('be.visible');
    }

    // Verify username error
    verifyUsernameError(expectedErrorMessage) {
        cy.get(this.webLocators.usernameError).should('have.text', expectedErrorMessage);
    }

    // Verify field validation errors
    verifyFieldError(fieldErrorSelector, expectedErrorMessage) {
        cy.get(fieldErrorSelector).should('contain.text', expectedErrorMessage);
    }

    // Verify required field errors
    verifyRequiredFieldErrors() {
        cy.get('span[id*=".errors"]').should('exist');
    }

    // Verify registration form is still visible (registration failed)
    verifyRegistrationFormVisible() {
        cy.get(this.webLocators.registerButton).should('be.visible');
    }

    // Fill individual fields for specific testing
    fillFirstName(firstName) {
        cy.get(this.webLocators.firstName).clear().type(firstName);
    }

    fillLastName(lastName) {
        cy.get(this.webLocators.lastName).clear().type(lastName);
    }

    fillUsername(username) {
        cy.get(this.webLocators.username).clear().type(username);
    }

    fillPassword(password) {
        cy.get(this.webLocators.password).clear().type(password);
    }

    fillConfirmPassword(password) {
        cy.get(this.webLocators.confirmPassword).clear().type(password);
    }

    // Clear all form fields
    clearAllFields() {
        cy.get(this.webLocators.firstName).clear();
        cy.get(this.webLocators.lastName).clear();
        cy.get(this.webLocators.street).clear();
        cy.get(this.webLocators.city).clear();
        cy.get(this.webLocators.state).clear();
        cy.get(this.webLocators.zipCode).clear();
        cy.get(this.webLocators.phoneNumber).clear();
        cy.get(this.webLocators.ssn).clear();
        cy.get(this.webLocators.username).clear();
        cy.get(this.webLocators.password).clear();
        cy.get(this.webLocators.confirmPassword).clear();
    }

    // Complete registration process
    registerUser(userData, generateRandomUsername = true) {
        this.visitRegistrationPage();
        this.fillRegistrationForm(userData, generateRandomUsername);
        this.submitRegistration();
    }

    // Complete registration process with unique username
    registerUserWithUniqueUsername(userData) {
        this.visitRegistrationPage();
        this.fillRegistrationForm(userData, true);
        this.submitRegistration();
    }
}

export default RegistrationPage;