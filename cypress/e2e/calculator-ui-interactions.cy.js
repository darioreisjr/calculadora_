/**
 * Testes de Interações de UI da Calculadora
 * Testa botões, clear, delete e formatação de display
 */

describe('Calculadora - Interações de UI', () => {
  beforeEach(() => {
    cy.visit('/index.html')
  })

  describe('Botões Numéricos', () => {
    it('deve clicar em todos os botões numéricos', () => {
      const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

      numbers.forEach(num => {
        cy.clearCalculator()
        cy.clickNumber(num)
        cy.verifyDisplay(num)
      })
    })

    it('deve permitir entrada de múltiplos dígitos', () => {
      cy.typeSequence(['1', '2', '3', '4', '5'])
      cy.verifyDisplay('12.345')
    })

    it('deve substituir zero inicial ao digitar número', () => {
      cy.verifyDisplay('0')
      cy.clickNumber('5')
      cy.verifyDisplay('5')
    })

    it('deve permitir zero após ponto decimal', () => {
      cy.clickNumber('1')
      cy.clickNumber('.')
      cy.clickNumber('0')
      cy.clickNumber('5')
      cy.verifyDisplay('1.05')
    })
  })

  describe('Botão de Ponto Decimal', () => {
    it('deve adicionar ponto decimal', () => {
      cy.clickNumber('5')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.verifyDisplay('5.5')
    })

    it('não deve permitir múltiplos pontos decimais', () => {
      cy.clickNumber('5')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.verifyDisplay('5.55')
    })

    it('deve permitir começar com ponto decimal', () => {
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.verifyDisplay('0.5')
    })
  })

  describe('Botão Clear (C)', () => {
    it('deve limpar o display', () => {
      cy.typeSequence(['1', '2', '3'])
      cy.verifyDisplay('123')

      cy.clearCalculator()
      cy.verifyDisplay('0')
    })

    it('deve limpar operação em andamento', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.verifyPreviousDisplay('5 +')

      cy.clearCalculator()
      cy.verifyDisplay('0')
      cy.verifyPreviousDisplay('')
    })

    it('deve resetar completamente a calculadora', () => {
      cy.calculate('10', 'add', '5')
      cy.clearCalculator()

      cy.clickNumber('3')
      cy.verifyDisplay('3')
    })
  })

  describe('Botão Delete (DEL)', () => {
    it('deve apagar o último dígito', () => {
      cy.typeSequence(['1', '2', '3'])
      cy.verifyDisplay('123')

      cy.clickOperation('delete')
      cy.verifyDisplay('12')
    })

    it('deve apagar até ficar zero', () => {
      cy.clickNumber('5')
      cy.clickOperation('delete')
      cy.verifyDisplay('0')
    })

    it('deve apagar ponto decimal', () => {
      cy.clickNumber('5')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.clickOperation('delete')
      cy.verifyDisplay('5.')

      cy.clickOperation('delete')
      cy.verifyDisplay('5')
    })

    it('deve apagar múltiplos dígitos', () => {
      cy.typeSequence(['9', '8', '7', '6'])
      cy.clickOperation('delete')
      cy.clickOperation('delete')
      cy.verifyDisplay('98')
    })

    it('não deve apagar após resultado', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')

      cy.clickOperation('delete')
      cy.verifyDisplay('8') // Não deve apagar
    })
  })

  describe('Formatação do Display', () => {
    it('deve formatar números grandes com separador de milhares', () => {
      cy.typeSequence(['1', '2', '3', '4', '5', '6', '7'])
      cy.get('[data-current-operand]').should('contain', '1.234.567')
    })

    it('deve formatar resultado com separador de milhares', () => {
      cy.calculate('1000', 'add', '500')
      cy.get('[data-current-operand]').should('contain', '1.500')
    })

    it('deve mostrar números decimais corretamente', () => {
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.verifyDisplay('0.5')
    })
  })

  describe('Estados dos Botões', () => {
    it('todos os botões devem estar visíveis', () => {
      // Números
      for (let i = 0; i <= 9; i++) {
        cy.get(`[data-number="${i}"]`).should('be.visible')
      }

      // Operadores
      cy.get('[data-action="add"]').should('be.visible')
      cy.get('[data-action="subtract"]').should('be.visible')
      cy.get('[data-action="multiply"]').should('be.visible')
      cy.get('[data-action="divide"]').should('be.visible')

      // Controles
      cy.get('[data-action="equals"]').should('be.visible')
      cy.get('[data-action="clear"]').should('be.visible')
      cy.get('[data-action="delete"]').should('be.visible')
      cy.get('[data-number="."]').should('be.visible')
    })

    it('botões devem ser clicáveis', () => {
      cy.get('[data-number="5"]').click()
      cy.get('[data-action="add"]').click()
      cy.get('[data-number="3"]').click()
      cy.get('[data-action="equals"]').click()

      cy.verifyDisplay('8')
    })

    it('botões devem ter feedback visual ao hover', () => {
      cy.get('[data-number="5"]').trigger('mouseover')
      cy.get('[data-number="5"]').should('have.css', 'cursor', 'pointer')
    })
  })

  describe('Comportamento após Operação', () => {
    it('deve resetar tela ao digitar após resultado', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')

      cy.clickNumber('2')
      cy.verifyDisplay('2')
    })

    it('deve permitir usar resultado em nova operação', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')

      cy.clickOperation('multiply')
      cy.clickNumber('2')
      cy.clickOperation('equals')
      cy.verifyDisplay('16')
    })
  })
})
