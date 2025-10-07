import RegistrationPage from '../Pages/RegistrationPage';

describe('Registration Test', () => {
  const registrationPage = new RegistrationPage();
  let testData;

  before(() => {
    cy.fixture('registrationtestdata').then((data) => {
      testData = data;
    });
  });

  it('should register a new user successfully', () => {
    // Use Page Object Model to register a new user
    registrationPage.registerUser(testData.validUser);
    
    // Verify successful registration using test data message
    registrationPage.verifySuccessfulRegistration(testData.messages.successMessage);
  });

  it('should show error when trying to register with existing username', () => {
    // Use Page Object Model to attempt registration with existing user data
    registrationPage.registerUser(testData.existingUser,false);
    
    // Verify that the appropriate error message is displayed
    registrationPage.verifyUsernameError(testData.messages.usernameExistsError);
  });

  /*
  it('should show errors when trying to register with empty fields', () => {
    // Visit registration page
    registrationPage.visitRegistrationPage();
    
    // Submit form with empty fields
    registrationPage.submitRegistration();
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
    
    // Verify required field errors are displayed
    registrationPage.verifyRequiredFieldErrors();
  });

  it('should show error for invalid phone number format', () => {
    // Use invalid format data but with valid other fields
    const invalidPhoneData = {
      ...testData.validUser,
      phoneNumber: testData.invalidData.invalidFormats.phoneNumber
    };
    
    registrationPage.registerUser(invalidPhoneData, true);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show error for invalid SSN format', () => {
    // Use invalid SSN format data
    const invalidSSNData = {
      ...testData.validUser,
      ssn: testData.invalidData.invalidFormats.ssn
    };
    
    registrationPage.registerUser(invalidSSNData, true);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show error for invalid zip code format', () => {
    // Use invalid zip code format data
    const invalidZipData = {
      ...testData.validUser,
      address: {
        ...testData.validUser.address,
        zipCode: testData.invalidData.invalidFormats.address.zipCode
      }
    };
    
    registrationPage.registerUser(invalidZipData, true);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show error for too short password', () => {
    // Use short password
    const shortPasswordData = {
      ...testData.validUser,
      password: testData.invalidData.invalidFormats.password
    };
    
    registrationPage.registerUser(shortPasswordData, true);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show error for invalid username with special characters', () => {
    // Use username with special characters
    const invalidUsernameData = {
      ...testData.validUser,
      username: testData.invalidData.invalidFormats.username
    };
    
    registrationPage.registerUser(invalidUsernameData, false);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show error when passwords do not match', () => {
    // Visit registration page and fill form with mismatched passwords
    registrationPage.visitRegistrationPage();
    registrationPage.fillRegistrationForm(testData.validUser, true);
    
    // Override confirm password with different value
    registrationPage.fillConfirmPassword('DifferentPassword123');
    
    // Submit registration
    registrationPage.submitRegistration();
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
  });

  it('should show errors for multiple invalid fields', () => {
    // Use data with multiple invalid formats
    registrationPage.registerUser(testData.invalidData.invalidFormats, true);
    
    // Verify registration form is still visible (registration failed)
    registrationPage.verifyRegistrationFormVisible();
    
    // Verify multiple errors are displayed
    registrationPage.verifyRequiredFieldErrors();
  });
*/

})