describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm')
    cy.get("input[type='text']").type('john')
    cy.get("input[type='password']").type('demo')
    cy.get("input[type='submit']").click()
    cy.contains('Accounts Overview')
    cy.get('tbody > :nth-child(18) > :nth-child(1) > a').click()
    cy.get('#month').select(3)
    cy.get("input.button[value='Go']").click()
    cy.get("input.button[value='Go']").click()
    cy.contains('No transactions found.')
  })
})