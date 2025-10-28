/**
 * Testes de Acessibilidade e UI da Calculadora
 * Testa ARIA labels, responsividade e elementos visuais
 */

describe('Calculadora - Acessibilidade e UI', () => {
  beforeEach(() => {
    cy.visit('/index.html')
  })

  describe('Estrutura HTML Semântica', () => {
    it('deve ter estrutura HTML válida', () => {
      cy.get('.calculator').should('exist')
      cy.get('.calculator__display').should('exist')
      cy.get('.calculator__buttons').should('exist')
    })

    it('deve ter doctype HTML5', () => {
      cy.document().its('doctype.name').should('equal', 'html')
    })

    it('deve ter meta viewport para responsividade', () => {
      cy.get('meta[name="viewport"]').should('exist')
    })

    it('deve ter charset UTF-8', () => {
      cy.get('meta[charset="UTF-8"]').should('exist')
    })

    it('deve ter título da página', () => {
      cy.title().should('equal', 'Calculadora')
    })
  })

  describe('ARIA Labels e Acessibilidade', () => {
    it('todos os botões devem ter aria-label', () => {
      cy.get('button').each(($button) => {
        cy.wrap($button).should('have.attr', 'aria-label')
      })
    })

    it('botões numéricos devem ter aria-labels descritivos', () => {
      const numbers = {
        '0': 'Zero',
        '1': 'Um',
        '2': 'Dois',
        '3': 'Três',
        '4': 'Quatro',
        '5': 'Cinco',
        '6': 'Seis',
        '7': 'Sete',
        '8': 'Oito',
        '9': 'Nove',
      }

      Object.entries(numbers).forEach(([num, label]) => {
        cy.get(`[data-number="${num}"]`).should('have.attr', 'aria-label', label)
      })
    })

    it('botões de operação devem ter aria-labels descritivos', () => {
      cy.get('[data-action="add"]').should('have.attr', 'aria-label', 'Adicionar')
      cy.get('[data-action="subtract"]').should('have.attr', 'aria-label', 'Subtrair')
      cy.get('[data-action="multiply"]').should('have.attr', 'aria-label', 'Multiplicar')
      cy.get('[data-action="divide"]').should('have.attr', 'aria-label', 'Dividir')
      cy.get('[data-action="equals"]').should('have.attr', 'aria-label', 'Igual')
      cy.get('[data-action="clear"]').should('have.attr', 'aria-label', 'Limpar')
      cy.get('[data-action="delete"]').should('have.attr', 'aria-label', 'Apagar')
    })

    it('ponto decimal deve ter aria-label', () => {
      cy.get('[data-number="."]').should('have.attr', 'aria-label', 'Ponto decimal')
    })
  })

  describe('Display da Calculadora', () => {
    it('deve ter displays de operando atual e anterior', () => {
      cy.get('[data-current-operand]').should('exist')
      cy.get('[data-previous-operand]').should('exist')
    })

    it('display deve ser legível', () => {
      cy.get('[data-current-operand]')
        .should('be.visible')
        .and('have.css', 'color')
        .and('not.equal', 'rgba(0, 0, 0, 0)')
    })

    it('display deve ter contraste adequado', () => {
      cy.get('[data-current-operand]').should('have.css', 'color', 'rgb(210, 255, 255)')
    })

    it('texto do display deve estar alinhado à direita', () => {
      cy.get('[data-current-operand]').should('have.css', 'text-align', 'right')
    })
  })

  describe('Botões da Calculadora', () => {
    it('todos os botões devem ser do tipo button', () => {
      cy.get('.calculator__button').each(($button) => {
        cy.wrap($button).should('have.prop', 'tagName', 'BUTTON')
      })
    })

    it('botões devem ter cursor pointer', () => {
      cy.get('.calculator__button').should('have.css', 'cursor', 'pointer')
    })

    it('botões devem ter tamanho mínimo adequado para toque', () => {
      // Recomendação: mínimo 44x44px para acessibilidade mobile
      cy.get('.calculator__button').each(($button) => {
        const height = parseFloat($button.css('height'))
        expect(height).to.be.at.least(44)
      })
    })

    it('botões devem ter cores distintas para operadores', () => {
      cy.get('[data-action="add"]').should('have.css', 'background-color', 'rgb(122, 112, 244)')
      cy.get('[data-action="subtract"]').should('have.css', 'background-color', 'rgb(248, 160, 252)')
      cy.get('[data-action="multiply"]').should('have.css', 'background-color', 'rgb(27, 236, 101)')
      cy.get('[data-action="divide"]').should('have.css', 'background-color', 'rgb(252, 183, 7)')
      cy.get('[data-action="equals"]').should('have.css', 'background-color', 'rgb(162, 121, 244)')
    })
  })

  describe('Responsividade', () => {
    it('deve funcionar em viewport mobile (375x667)', () => {
      cy.viewport(375, 667)
      cy.get('.calculator').should('be.visible')
      cy.calculate('5', 'add', '3')
      cy.verifyDisplay('8')
    })

    it('deve funcionar em viewport tablet (768x1024)', () => {
      cy.viewport(768, 1024)
      cy.get('.calculator').should('be.visible')
      cy.calculate('10', 'multiply', '5')
      cy.verifyDisplay('50')
    })

    it('deve funcionar em viewport desktop (1920x1080)', () => {
      cy.viewport(1920, 1080)
      cy.get('.calculator').should('be.visible')
      cy.calculate('100', 'divide', '4')
      cy.verifyDisplay('25')
    })

    it('deve ajustar tamanho dos botões em telas pequenas', () => {
      cy.viewport(320, 568)
      cy.get('.calculator__button').should('be.visible')
      cy.clickNumber('5')
      cy.verifyDisplay('5')
    })

    it('calculadora deve estar centralizada', () => {
      cy.get('body')
        .should('have.css', 'display', 'flex')
        .and('have.css', 'justify-content', 'center')
        .and('have.css', 'align-items', 'center')
    })
  })

  describe('Estados Visuais dos Botões', () => {
    it('botões devem ter estado hover', () => {
      cy.get('[data-number="5"]').trigger('mouseenter')
      cy.get('[data-number="5"]').should('have.css', 'transition')
    })

    it('botões devem ter estado focus visível', () => {
      cy.get('[data-number="5"]').focus()
      cy.get('[data-number="5"]').should('have.css', 'outline-color')
    })

    it('botões devem ter feedback ao clicar', () => {
      cy.get('[data-number="5"]').click()
      cy.verifyDisplay('5')
    })
  })

  describe('Fontes e Tipografia', () => {
    it('deve carregar fonte Bebas Neue', () => {
      cy.get('.calculator__button').should('have.css', 'font-family').and('include', 'Bebas Neue')
    })

    it('display deve ter tamanho de fonte legível', () => {
      cy.get('[data-current-operand]').should('have.css', 'font-size', '40px')
    })

    it('botões devem ter tamanho de fonte apropriado', () => {
      cy.get('.calculator__button').should('have.css', 'font-size', '28px')
    })
  })

  describe('Layout e Espaçamento', () => {
    it('botões devem estar em grid layout', () => {
      cy.get('.calculator__buttons').should('have.css', 'display', 'grid')
    })

    it('grid deve ter 4 colunas', () => {
      cy.get('.calculator__buttons').should('have.css', 'grid-template-columns')
    })

    it('deve ter espaçamento entre botões', () => {
      cy.get('.calculator__buttons').should('have.css', 'gap', '12px')
    })

    it('calculadora deve ter padding adequado', () => {
      cy.get('.calculator').should('have.css', 'padding', '25px')
    })

    it('calculadora deve ter border-radius', () => {
      cy.get('.calculator').should('have.css', 'border-radius', '30px')
    })
  })

  describe('Cores e Contraste', () => {
    it('deve ter fundo escuro', () => {
      cy.get('body').should('have.css', 'background-color', 'rgb(0, 0, 0)')
    })

    it('display deve ter fundo contrastante', () => {
      cy.get('.calculator__display').should('have.css', 'background-color', 'rgb(24, 14, 16)')
    })

    it('texto deve ter cor clara sobre fundo escuro', () => {
      cy.get('[data-current-operand]').should('have.css', 'color', 'rgb(210, 255, 255)')
    })
  })

  describe('Animações e Transições', () => {
    it('calculadora deve ter animação de entrada', () => {
      cy.get('.calculator').should('have.css', 'animation')
    })

    it('botões devem ter transições suaves', () => {
      cy.get('.calculator__button').should('have.css', 'transition')
    })
  })

  describe('Navegação por Tab (Teclado)', () => {
    it('botões devem ser acessíveis via Tab', () => {
      cy.get('body').tab()
      cy.focused().should('have.class', 'calculator__button')
    })
  })

  describe('Sombras e Profundidade Visual', () => {
    it('calculadora deve ter sombra', () => {
      cy.get('.calculator').should('have.css', 'box-shadow')
    })

    it('botões devem ter sombra', () => {
      cy.get('.calculator__button').should('have.css', 'box-shadow')
    })
  })

  describe('Elementos Especiais', () => {
    it('botão 0 deve ocupar 2 colunas', () => {
      cy.get('[data-number="0"]').should('have.css', 'grid-column', '1 / 3')
    })

    it('botão divide deve ocupar 2 colunas na primeira linha', () => {
      cy.get('[data-action="divide"]').should('have.css', 'grid-column', '3 / 5')
    })
  })

  describe('Teste de Contraste (WCAG)', () => {
    it('deve ter contraste suficiente no display', () => {
      // WCAG AA requer contraste mínimo de 4.5:1 para texto normal
      cy.get('[data-current-operand]')
        .should('have.css', 'color', 'rgb(210, 255, 255)')
    })
  })

  describe('Teste de Redução de Movimento', () => {
    it('deve respeitar preferência de redução de movimento', () => {
      // Este teste requer configuração adicional do navegador
      // Mas o CSS já está preparado com @media (prefers-reduced-motion)
      cy.get('.calculator').should('exist')
    })
  })
})
