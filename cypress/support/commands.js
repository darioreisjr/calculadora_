// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Custom command to click a calculator button by its value
 * @example cy.clickButton('7')
 * @example cy.clickButton('+')
 */
Cypress.Commands.add('clickButton', (value) => {
  cy.get(`[data-number="${value}"]`).click()
    .or(`[data-action="${value}"]`).click()
})

/**
 * Custom command to click a number button
 * @example cy.clickNumber('5')
 */
Cypress.Commands.add('clickNumber', (number) => {
  cy.get(`[data-number="${number}"]`).click()
})

/**
 * Custom command to click an operation button
 * @example cy.clickOperation('add')
 */
Cypress.Commands.add('clickOperation', (operation) => {
  cy.get(`[data-action="${operation}"]`).click()
})

/**
 * Custom command to verify the current display value
 * @example cy.verifyDisplay('123')
 */
Cypress.Commands.add('verifyDisplay', (value) => {
  cy.get('[data-current-operand]').should('have.text', value)
})

/**
 * Custom command to verify the previous display value
 * @example cy.verifyPreviousDisplay('10 +')
 */
Cypress.Commands.add('verifyPreviousDisplay', (value) => {
  cy.get('[data-previous-operand]').should('have.text', value)
})

/**
 * Custom command to clear the calculator
 * @example cy.clearCalculator()
 */
Cypress.Commands.add('clearCalculator', () => {
  cy.get('[data-action="clear"]').click()
})

/**
 * Custom command to perform a complete calculation
 * @example cy.calculate('5', 'add', '3') // 5 + 3
 */
Cypress.Commands.add('calculate', (num1, operation, num2) => {
  // Enter first number
  num1.toString().split('').forEach(digit => {
    cy.clickNumber(digit)
  })

  // Click operation
  cy.clickOperation(operation)

  // Enter second number
  num2.toString().split('').forEach(digit => {
    cy.clickNumber(digit)
  })

  // Click equals
  cy.clickOperation('equals')
})

/**
 * Custom command to type a sequence of buttons
 * @example cy.typeSequence(['1', '2', '3'])
 */
Cypress.Commands.add('typeSequence', (sequence) => {
  sequence.forEach(item => {
    cy.clickNumber(item)
  })
})
