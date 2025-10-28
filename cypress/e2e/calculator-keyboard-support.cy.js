/**
 * Testes de Suporte a Teclado da Calculadora
 * Testa todas as interações via teclado
 */

describe('Calculadora - Suporte a Teclado', () => {
  beforeEach(() => {
    cy.visit('/index.html')
  })

  describe('Digitação de Números', () => {
    it('deve digitar números de 0 a 9 via teclado', () => {
      for (let i = 0; i <= 9; i++) {
        cy.clearCalculator()
        cy.get('body').type(i.toString())
        cy.verifyDisplay(i.toString())
      }
    })

    it('deve digitar sequência de números', () => {
      cy.get('body').type('123456')
      cy.get('[data-current-operand]').should('contain', '123.456')
    })

    it('deve digitar ponto decimal via teclado', () => {
      cy.get('body').type('5.5')
      cy.verifyDisplay('5.5')
    })
  })

  describe('Operadores via Teclado', () => {
    it('deve adicionar via teclado (+)', () => {
      cy.get('body').type('5+3')
      cy.verifyPreviousDisplay('5 +')
      cy.verifyDisplay('3')
    })

    it('deve subtrair via teclado (-)', () => {
      cy.get('body').type('10-3')
      cy.verifyPreviousDisplay('10 -')
      cy.verifyDisplay('3')
    })

    it('deve multiplicar via teclado (*)', () => {
      cy.get('body').type('6*7')
      cy.verifyPreviousDisplay('6 ×')
      cy.verifyDisplay('7')
    })

    it('deve dividir via teclado (/)', () => {
      cy.get('body').type('15/3')
      cy.verifyPreviousDisplay('15 /')
      cy.verifyDisplay('3')
    })
  })

  describe('Tecla Enter para Calcular', () => {
    it('deve calcular ao pressionar Enter', () => {
      cy.get('body').type('5+3{enter}')
      cy.verifyDisplay('8')
    })

    it('deve calcular operações complexas com Enter', () => {
      cy.get('body').type('10*5+20{enter}')
      cy.verifyDisplay('70') // (10 * 5) + 20 = 70
    })
  })

  describe('Tecla Escape para Limpar', () => {
    it('deve limpar ao pressionar Escape', () => {
      cy.get('body').type('12345')
      cy.get('[data-current-operand]').should('contain', '12.345')

      cy.get('body').type('{esc}')
      cy.verifyDisplay('0')
    })

    it('deve limpar operação em andamento com Escape', () => {
      cy.get('body').type('5+3')
      cy.verifyPreviousDisplay('5 +')

      cy.get('body').type('{esc}')
      cy.verifyDisplay('0')
      cy.verifyPreviousDisplay('')
    })
  })

  describe('Tecla Backspace para Apagar', () => {
    it('deve apagar último dígito ao pressionar Backspace', () => {
      cy.get('body').type('12345')
      cy.get('body').type('{backspace}')
      cy.get('[data-current-operand]').should('contain', '1.234')
    })

    it('deve apagar múltiplos dígitos com Backspace', () => {
      cy.get('body').type('9876')
      cy.get('body').type('{backspace}{backspace}')
      cy.verifyDisplay('98')
    })

    it('deve resultar em zero ao apagar todos os dígitos', () => {
      cy.get('body').type('5')
      cy.get('body').type('{backspace}')
      cy.verifyDisplay('0')
    })
  })

  describe('Cálculos Completos via Teclado', () => {
    it('deve realizar adição completa via teclado', () => {
      cy.get('body').type('25+75{enter}')
      cy.verifyDisplay('100')
    })

    it('deve realizar subtração completa via teclado', () => {
      cy.get('body').type('100-45{enter}')
      cy.verifyDisplay('55')
    })

    it('deve realizar multiplicação completa via teclado', () => {
      cy.get('body').type('12*8{enter}')
      cy.verifyDisplay('96')
    })

    it('deve realizar divisão completa via teclado', () => {
      cy.get('body').type('144/12{enter}')
      cy.verifyDisplay('12')
    })
  })

  describe('Sequências Complexas via Teclado', () => {
    it('deve realizar múltiplas operações via teclado', () => {
      cy.get('body').type('10+5*2{enter}')
      cy.verifyDisplay('30') // (10 + 5) * 2 = 30
    })

    it('deve permitir corrigir entrada com Backspace', () => {
      cy.get('body').type('123')
      cy.get('body').type('{backspace}{backspace}')
      cy.get('body').type('56{enter}')
      cy.verifyDisplay('156')
    })

    it('deve permitir limpar e recalcular', () => {
      cy.get('body').type('5+5{enter}')
      cy.verifyDisplay('10')

      cy.get('body').type('{esc}')
      cy.get('body').type('20-8{enter}')
      cy.verifyDisplay('12')
    })
  })

  describe('Decimais via Teclado', () => {
    it('deve calcular números decimais via teclado', () => {
      cy.get('body').type('2.5+3.7{enter}')
      cy.verifyDisplay('6.2')
    })

    it('não deve permitir múltiplos pontos decimais via teclado', () => {
      cy.get('body').type('5.5.5')
      cy.verifyDisplay('5.55')
    })
  })

  describe('Combinação de Mouse e Teclado', () => {
    it('deve permitir começar com mouse e terminar com teclado', () => {
      cy.clickNumber('5')
      cy.get('body').type('+3{enter}')
      cy.verifyDisplay('8')
    })

    it('deve permitir começar com teclado e terminar com mouse', () => {
      cy.get('body').type('10+')
      cy.clickNumber('5')
      cy.clickOperation('equals')
      cy.verifyDisplay('15')
    })

    it('deve permitir alternar entre mouse e teclado livremente', () => {
      cy.get('body').type('5')
      cy.clickOperation('multiply')
      cy.get('body').type('3')
      cy.clickOperation('add')
      cy.get('body').type('2{enter}')
      cy.verifyDisplay('17') // (5 * 3) + 2 = 17
    })
  })

  describe('Teclas Especiais', () => {
    it('deve ignorar teclas não relacionadas', () => {
      cy.clickNumber('5')
      cy.get('body').type('abc')
      cy.verifyDisplay('5')
    })

    it('deve processar apenas números e operadores válidos', () => {
      cy.get('body').type('5@#$+%^&3!@#')
      cy.verifyDisplay('3')
    })
  })

  describe('Prevenção de Comportamento Padrão', () => {
    it('Enter não deve submeter formulário (se houver)', () => {
      cy.get('body').type('5+3')
      cy.get('body').type('{enter}')

      // Deve calcular, não recarregar a página
      cy.verifyDisplay('8')
      cy.url().should('include', '/index.html')
    })
  })

  describe('Acessibilidade via Teclado', () => {
    it('deve permitir navegação completa sem mouse', () => {
      // Sequência completa via teclado
      cy.get('body')
        .type('100')
        .type('-')
        .type('25')
        .type('*')
        .type('2')
        .type('/')
        .type('5')
        .type('{enter}')

      // ((100 - 25) * 2) / 5 = 30
      cy.verifyDisplay('30')
    })

    it('deve permitir correção de erros via teclado', () => {
      cy.get('body').type('999')
      cy.get('body').type('{backspace}{backspace}{backspace}')
      cy.get('body').type('5+5{enter}')
      cy.verifyDisplay('10')
    })
  })
})
