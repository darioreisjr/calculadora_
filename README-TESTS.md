# Testes da Calculadora com Cypress

Este projeto inclui uma suíte completa de testes E2E usando Cypress.

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🚀 Instalação

```bash
# Instalar dependências
npm install
```

## 🧪 Executando os Testes

### Modo Interativo (Interface Gráfica)

```bash
npm run test:open
```

Este comando abre a interface do Cypress onde você pode:
- Visualizar todos os testes
- Executar testes individualmente
- Ver execução em tempo real
- Debugar testes facilmente

### Modo Headless (Linha de Comando)

```bash
# Executar todos os testes
npm test

# Executar com navegador visível
npm run test:headed

# Executar em navegador específico
npm run test:chrome
npm run test:firefox
```

## 📁 Estrutura de Testes

```
cypress/
├── e2e/
│   ├── calculator-basic-operations.cy.js    # Testes de operações matemáticas (+, -, *, /)
│   ├── calculator-ui-interactions.cy.js      # Testes de interação com UI (botões, display)
│   ├── calculator-edge-cases.cy.js           # Testes de casos extremos e validações
│   ├── calculator-keyboard-support.cy.js     # Testes de suporte a teclado
│   └── calculator-accessibility.cy.js        # Testes de acessibilidade e UI
├── support/
│   ├── commands.js                           # Comandos customizados do Cypress
│   └── e2e.js                                # Configurações globais
└── fixtures/                                 # Dados de teste (se necessário)
```

## 🔍 Cobertura de Testes

### 1. Operações Básicas (calculator-basic-operations.cy.js)
- ✅ Adição de números positivos, negativos e decimais
- ✅ Subtração com resultados positivos e negativos
- ✅ Multiplicação incluindo por zero
- ✅ Divisão com validação de divisão por zero
- ✅ Operações encadeadas
- ✅ Display de operação anterior

**Total: 15 testes**

### 2. Interações de UI (calculator-ui-interactions.cy.js)
- ✅ Clique em todos os botões numéricos (0-9)
- ✅ Entrada de múltiplos dígitos
- ✅ Ponto decimal (incluindo validação de múltiplos pontos)
- ✅ Botão Clear (C) - limpar display e operações
- ✅ Botão Delete (DEL) - apagar último dígito
- ✅ Formatação de números com separador de milhares
- ✅ Estados dos botões (visibilidade, clicabilidade)
- ✅ Comportamento após operações

**Total: 23 testes**

### 3. Edge Cases e Validações (calculator-edge-cases.cy.js)
- ✅ Divisão por zero com mensagem de erro
- ✅ Limpeza automática de erro após 2 segundos
- ✅ Números muito grandes
- ✅ Números decimais muito pequenos
- ✅ Arredondamento de precisão (0.1 + 0.2 = 0.3)
- ✅ Operações consecutivas
- ✅ Validação de entrada (múltiplos zeros, pontos decimais)
- ✅ Sequências complexas de cálculos
- ✅ Valores negativos

**Total: 25 testes**

### 4. Suporte a Teclado (calculator-keyboard-support.cy.js)
- ✅ Digitação de números (0-9)
- ✅ Operadores via teclado (+, -, *, /)
- ✅ Enter para calcular
- ✅ Escape para limpar
- ✅ Backspace para apagar
- ✅ Cálculos completos via teclado
- ✅ Combinação de mouse e teclado
- ✅ Prevenção de comportamento padrão
- ✅ Navegação completa sem mouse

**Total: 21 testes**

### 5. Acessibilidade e UI (calculator-accessibility.cy.js)
- ✅ Estrutura HTML semântica
- ✅ ARIA labels em todos os botões
- ✅ Display legível e com contraste adequado
- ✅ Responsividade (mobile, tablet, desktop)
- ✅ Estados visuais dos botões (hover, focus, active)
- ✅ Fontes e tipografia
- ✅ Layout em grid
- ✅ Cores e contraste (WCAG)
- ✅ Animações e transições
- ✅ Navegação por Tab
- ✅ Sombras e profundidade visual

**Total: 28 testes**

## 📊 Resumo da Cobertura

- **Total de Testes:** 112+
- **Operações Matemáticas:** 15 testes
- **Interações de UI:** 23 testes
- **Edge Cases:** 25 testes
- **Suporte a Teclado:** 21 testes
- **Acessibilidade:** 28 testes

## 🎯 Comandos Customizados

O projeto inclui comandos customizados para facilitar os testes:

```javascript
// Clicar em número
cy.clickNumber('5')

// Clicar em operação
cy.clickOperation('add')

// Verificar display
cy.verifyDisplay('123')

// Verificar display anterior
cy.verifyPreviousDisplay('10 +')

// Limpar calculadora
cy.clearCalculator()

// Realizar cálculo completo
cy.calculate('5', 'add', '3') // 5 + 3 = 8

// Digitar sequência
cy.typeSequence(['1', '2', '3'])
```

## 🌐 Servindo a Aplicação para Testes

Para executar os testes, você precisa servir o arquivo HTML. Opções:

### Opção 1: Servidor HTTP Simples

```bash
# Instalar http-server globalmente
npm install -g http-server

# Servir na porta 8080
http-server -p 8080
```

### Opção 2: Python SimpleHTTPServer

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

### Opção 3: Live Server (VS Code)

Se você usa VS Code, instale a extensão "Live Server" e clique com o botão direito em `index.html` > "Open with Live Server".

### Opção 4: Alterar baseUrl no cypress.config.js

Se você usar arquivo local diretamente:

```javascript
// cypress.config.js
baseUrl: 'file:///caminho/absoluto/para/calculadora_'
```

## 📹 Vídeos e Screenshots

Os testes geram automaticamente:
- **Vídeos** de cada execução em `cypress/videos/`
- **Screenshots** de falhas em `cypress/screenshots/`

## 🐛 Debugging

Para debugar testes:

1. Adicione `.debug()` em qualquer comando:
   ```javascript
   cy.clickNumber('5').debug()
   ```

2. Use `cy.pause()` para pausar execução:
   ```javascript
   cy.pause()
   cy.clickNumber('5')
   ```

3. Abra DevTools no Cypress:
   - Pressione F12 durante execução

## ✅ Boas Práticas Implementadas

1. **Testes Independentes**: Cada teste limpa o estado antes de executar
2. **Comandos Reutilizáveis**: Comandos customizados para ações comuns
3. **Organização**: Testes agrupados por funcionalidade
4. **Descrições Claras**: Nomes descritivos para cada teste
5. **Assertions Específicas**: Verificações precisas do comportamento
6. **Cobertura Completa**: Testa casos normais e extremos

## 🚨 Troubleshooting

### Erro: "baseUrl not set"
- Certifique-se de que está servindo a aplicação em http://localhost:8080
- Ou altere `baseUrl` em `cypress.config.js`

### Erro: "Cannot read property 'click' of undefined"
- Verifique se os seletores estão corretos
- Certifique-se de que o HTML está carregado

### Testes lentos
- Use `cypress run` ao invés de `cypress open`
- Desative vídeos em `cypress.config.js`: `video: false`

## 📚 Recursos

- [Documentação Cypress](https://docs.cypress.io/)
- [Melhores Práticas](https://docs.cypress.io/guides/references/best-practices)
- [API Reference](https://docs.cypress.io/api/table-of-contents)

## 🤝 Contribuindo

Ao adicionar novos recursos à calculadora, não esqueça de:

1. Criar testes correspondentes
2. Executar todos os testes: `npm test`
3. Verificar cobertura
4. Atualizar esta documentação

## 📝 Licença

MIT
