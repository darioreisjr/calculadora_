/**
 * Testes de Edge Cases e Validações da Calculadora
 * Testa cenários extremos, erros e validações
 */

describe('Calculadora - Edge Cases e Validações', () => {
  beforeEach(() => {
    cy.visit('/index.html')
  })

  describe('Divisão por Zero', () => {
    it('deve exibir erro ao dividir por zero', () => {
      cy.calculate('10', 'divide', '0')
      cy.get('[data-current-operand]').should('contain', 'Erro')
    })

    it('deve limpar erro automaticamente após 2 segundos', () => {
      cy.calculate('10', 'divide', '0')
      cy.get('[data-current-operand]').should('contain', 'Erro')

      cy.wait(2100)
      cy.verifyDisplay('0')
    })

    it('deve permitir nova operação após erro', () => {
      cy.calculate('10', 'divide', '0')
      cy.wait(2100)

      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')
    })

    it('deve exibir erro ao dividir zero por zero', () => {
      cy.calculate('0', 'divide', '0')
      cy.get('[data-current-operand]').should('contain', 'Erro')
    })
  })

  describe('Números Muito Grandes', () => {
    it('deve lidar com números grandes', () => {
      cy.typeSequence(['9', '9', '9', '9', '9', '9', '9'])
      cy.clickOperation('add')
      cy.clickNumber('1')
      cy.clickOperation('equals')

      cy.get('[data-current-operand]').should('contain', '10.000.000')
    })

    it('deve multiplicar números grandes', () => {
      cy.calculate('999999', 'multiply', '2')
      cy.get('[data-current-operand]').should('contain', '1.999.998')
    })
  })

  describe('Números Muito Pequenos (Decimais)', () => {
    it('deve lidar com decimais pequenos', () => {
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('0')
      cy.clickNumber('0')
      cy.clickNumber('1')
      cy.clickOperation('add')
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('0')
      cy.clickNumber('0')
      cy.clickNumber('1')
      cy.clickOperation('equals')

      cy.verifyDisplay('0.002')
    })

    it('deve arredondar precisão de ponto flutuante', () => {
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('1')
      cy.clickOperation('add')
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('2')
      cy.clickOperation('equals')

      // JavaScript tem problemas com 0.1 + 0.2, mas nossa calculadora deve arredondar
      cy.verifyDisplay('0.3')
    })
  })

  describe('Operações Consecutivas', () => {
    it('deve calcular automaticamente ao pressionar nova operação', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickNumber('3')
      cy.verifyDisplay('3')

      // Pressionar nova operação deve calcular 5+3 primeiro
      cy.clickOperation('multiply')
      cy.verifyDisplay('8')
      cy.verifyPreviousDisplay('8 ×')
    })

    it('deve encadear múltiplas operações', () => {
      cy.clickNumber('2')
      cy.clickOperation('add')
      cy.clickNumber('3')
      cy.clickOperation('multiply')
      cy.clickNumber('4')
      cy.clickOperation('subtract')
      cy.clickNumber('5')
      cy.clickOperation('equals')

      // ((2 + 3) * 4) - 5 = 20 - 5 = 15
      cy.verifyDisplay('15')
    })
  })

  describe('Operador sem Número', () => {
    it('não deve fazer nada ao pressionar operador sem número', () => {
      cy.clickOperation('add')
      cy.verifyDisplay('0')
      cy.verifyPreviousDisplay('')
    })

    it('deve permitir trocar de operador antes de digitar segundo número', () => {
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickOperation('multiply')

      cy.verifyPreviousDisplay('5 ×')
    })
  })

  describe('Equals sem Operação', () => {
    it('não deve fazer nada ao pressionar equals sem operação', () => {
      cy.clickNumber('5')
      cy.clickOperation('equals')
      cy.verifyDisplay('5')
    })

    it('deve manter resultado ao pressionar equals múltiplas vezes', () => {
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')

      cy.clickOperation('equals')
      cy.verifyDisplay('8')

      cy.clickOperation('equals')
      cy.verifyDisplay('8')
    })
  })

  describe('Validação de Entrada', () => {
    it('não deve permitir múltiplos zeros iniciais', () => {
      cy.clickNumber('0')
      cy.clickNumber('0')
      cy.clickNumber('0')
      cy.verifyDisplay('0')
    })

    it('deve permitir zero após operador', () => {
      cy.clickNumber('5')
      cy.clickOperation('multiply')
      cy.clickNumber('0')
      cy.verifyDisplay('0')
    })

    it('não deve permitir ponto decimal duplicado', () => {
      cy.clickNumber('1')
      cy.clickNumber('.')
      cy.clickNumber('2')
      cy.clickNumber('.')
      cy.clickNumber('3')
      cy.verifyDisplay('1.23')
    })
  })

  describe('Sequências Complexas', () => {
    it('deve realizar cálculo complexo corretamente', () => {
      // (100 - 50) * 2 / 5 + 10 = 30
      cy.clickNumber('1')
      cy.clickNumber('0')
      cy.clickNumber('0')
      cy.clickOperation('subtract')
      cy.clickNumber('5')
      cy.clickNumber('0')
      cy.clickOperation('multiply')
      cy.clickNumber('2')
      cy.clickOperation('divide')
      cy.clickNumber('5')
      cy.clickOperation('add')
      cy.clickNumber('1')
      cy.clickNumber('0')
      cy.clickOperation('equals')

      cy.verifyDisplay('30')
    })

    it('deve limpar e recalcular corretamente', () => {
      cy.calculate('10', 'add', '5')
      cy.verifyDisplay('15')

      cy.clearCalculator()
      cy.verifyDisplay('0')

      cy.calculate('20', 'subtract', '8')
      cy.verifyDisplay('12')
    })
  })

  describe('Precisão de Arredondamento', () => {
    it('deve arredondar resultados muito longos', () => {
      cy.calculate('10', 'divide', '3')
      // Deve ter no máximo 8 casas decimais
      cy.get('[data-current-operand]').invoke('text').then(text => {
        const decimalPart = text.split('.')[1]
        expect(decimalPart.length).to.be.at.most(8)
      })
    })

    it('deve lidar com problemas de precisão do JavaScript', () => {
      // 0.1 + 0.2 = 0.30000000000000004 em JavaScript
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('1')
      cy.clickOperation('add')
      cy.clickNumber('0')
      cy.clickNumber('.')
      cy.clickNumber('2')
      cy.clickOperation('equals')

      cy.verifyDisplay('0.3')
    })
  })

  describe('Operações com Resultado Anterior', () => {
    it('deve usar resultado anterior em nova operação', () => {
      cy.calculate('10', 'add', '5')
      cy.verifyDisplay('15')

      cy.clickOperation('divide')
      cy.clickNumber('3')
      cy.clickOperation('equals')
      cy.verifyDisplay('5')
    })

    it('deve resetar ao digitar número após resultado', () => {
      cy.calculate('10', 'add', '5')
      cy.verifyDisplay('15')

      cy.clickNumber('7')
      cy.verifyDisplay('7')
    })
  })

  describe('Valores Negativos', () => {
    it('deve exibir números negativos corretamente', () => {
      cy.calculate('5', 'subtract', '10')
      cy.verifyDisplay('-5')
    })

    it('deve calcular com números negativos', () => {
      cy.clickNumber('5')
      cy.clickOperation('subtract')
      cy.clickNumber('1')
      cy.clickNumber('0')
      cy.clickOperation('multiply')
      cy.clickNumber('2')
      cy.clickOperation('equals')

      // (5 - 10) * 2 = -10
      cy.verifyDisplay('-10')
    })
  })
})
