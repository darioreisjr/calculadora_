/**
 * Testes de Operações Básicas da Calculadora
 * Testa adição, subtração, multiplicação e divisão
 */

describe('Calculadora - Operações Básicas', () => {
  beforeEach(() => {
    // Visita a página da calculadora antes de cada teste
    // Para testes locais, use: cy.visit('file:///caminho/para/index.html')
    // Ou sirva via servidor local: cy.visit('http://localhost:8080')
    cy.visit('/index.html')
  })

  describe('Adição', () => {
    it('deve somar dois números positivos', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')
    })

    it('deve somar números decimais', () => {
      cy.clickNumber('2')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickNumber('3')
      cy.clickNumber('.')
      cy.clickNumber('7')
      cy.clickOperation('equals')
      cy.verifyDisplay('6.2')
    })

    it('deve somar números grandes', () => {
      cy.calculate('999', 'add', '1')
      cy.verifyDisplay('1.000')
    })

    it('deve permitir operações encadeadas de adição', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickNumber('3')
      cy.clickOperation('add')
      cy.clickNumber('2')
      cy.clickOperation('equals')
      cy.verifyDisplay('10')
    })
  })

  describe('Subtração', () => {
    it('deve subtrair dois números positivos', () => {
      cy.calculate('10', 'subtract', '3')
      cy.verifyDisplay('7')
    })

    it('deve resultar em número negativo', () => {
      cy.calculate('5', 'subtract', '8')
      cy.verifyDisplay('-3')
    })

    it('deve subtrair números decimais', () => {
      cy.clickNumber('5')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.clickOperation('subtract')
      cy.clickNumber('2')
      cy.clickNumber('.')
      cy.clickNumber('3')
      cy.clickOperation('equals')
      cy.verifyDisplay('3.2')
    })
  })

  describe('Multiplicação', () => {
    it('deve multiplicar dois números', () => {
      cy.calculate('6', 'multiply', '7')
      cy.verifyDisplay('42')
    })

    it('deve multiplicar por zero', () => {
      cy.calculate('5', 'multiply', '0')
      cy.verifyDisplay('0')
    })

    it('deve multiplicar números decimais', () => {
      cy.clickNumber('2')
      cy.clickNumber('.')
      cy.clickNumber('5')
      cy.clickOperation('multiply')
      cy.clickNumber('4')
      cy.clickOperation('equals')
      cy.verifyDisplay('10')
    })

    it('deve multiplicar números negativos', () => {
      cy.clickNumber('5')
      cy.clickOperation('multiply')
      cy.clickNumber('0')
      cy.clickOperation('subtract')
      cy.clickNumber('3')
      cy.clickOperation('equals')
      cy.verifyDisplay('-15')
    })
  })

  describe('Divisão', () => {
    it('deve dividir dois números', () => {
      cy.calculate('15', 'divide', '3')
      cy.verifyDisplay('5')
    })

    it('deve exibir erro ao dividir por zero', () => {
      cy.calculate('10', 'divide', '0')
      cy.get('[data-current-operand]').should('contain', 'Erro')

      // Aguarda o erro ser limpo automaticamente
      cy.wait(2100)
      cy.verifyDisplay('0')
    })

    it('deve dividir com resultado decimal', () => {
      cy.calculate('10', 'divide', '4')
      cy.verifyDisplay('2.5')
    })

    it('deve arredondar divisões com muitas casas decimais', () => {
      cy.calculate('10', 'divide', '3')
      cy.get('[data-current-operand]').should('contain', '3.33333333')
    })
  })

  describe('Operações Mistas', () => {
    it('deve realizar sequência de operações diferentes', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickNumber('3')
      cy.clickOperation('multiply')
      cy.clickNumber('2')
      cy.clickOperation('equals')
      cy.verifyDisplay('16') // (5 + 3) * 2 = 16
    })

    it('deve permitir nova operação após igual', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')

      cy.clickOperation('multiply')
      cy.clickNumber('2')
      cy.clickOperation('equals')
      cy.verifyDisplay('16')
    })
  })

  describe('Display de Operação Anterior', () => {
    it('deve mostrar operação anterior durante cálculo', () => {
      cy.clickNumber('1')
      cy.clickNumber('0')
      cy.clickOperation('add')
      cy.verifyPreviousDisplay('10 +')

      cy.clickNumber('5')
      cy.clickOperation('equals')
      cy.verifyDisplay('15')
      cy.verifyPreviousDisplay('')
    })

    it('deve atualizar operação ao trocar de operador', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.verifyPreviousDisplay('5 +')

      cy.clickOperation('multiply')
      cy.verifyPreviousDisplay('5 ×')
    })
  })
})
