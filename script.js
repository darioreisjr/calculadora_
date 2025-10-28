/**
 * Classe Calculator - Gerencia toda a lógica da calculadora
 * Refatorada para evitar uso de eval() e seguir boas práticas
 */
class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    /**
     * Limpa todos os valores da calculadora
     */
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    /**
     * Apaga o último dígito
     */
    delete() {
        if (this.shouldResetScreen) return;

        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    /**
     * Adiciona um número ao display
     * @param {string} number - O número ou ponto decimal a ser adicionado
     */
    appendNumber(number) {
        // Reseta a tela se necessário (após uma operação)
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }

        // Previne múltiplos pontos decimais
        if (number === '.' && this.currentOperand.includes('.')) return;

        // Substitui 0 inicial por número (exceto se for ponto decimal)
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    /**
     * Define a operação matemática
     * @param {string} operation - A operação a ser realizada
     */
    chooseOperation(operation) {
        // Se já existe uma operação, calcula o resultado primeiro
        if (this.currentOperand === '') return;

        if (this.previousOperand !== '') {
            this.calculate();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    /**
     * Realiza o cálculo baseado na operação selecionada
     * Substituindo eval() por lógica segura
     */
    calculate() {
        let result;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        // Valida se ambos os números são válidos
        if (isNaN(prev) || isNaN(current)) return;

        // Realiza a operação apropriada
        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '×':
            case '*':
                result = prev * current;
                break;
            case '/':
            case '÷':
                // Previne divisão por zero
                if (current === 0) {
                    this.showError('Erro: Divisão por zero');
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        // Limita casas decimais para evitar problemas de precisão
        this.currentOperand = this.roundResult(result).toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    /**
     * Arredonda o resultado para evitar problemas de precisão do JavaScript
     * @param {number} number - Número a ser arredondado
     * @returns {number} - Número arredondado
     */
    roundResult(number) {
        return Math.round((number + Number.EPSILON) * 100000000) / 100000000;
    }

    /**
     * Mostra mensagem de erro
     * @param {string} message - Mensagem de erro
     */
    showError(message) {
        this.currentOperand = message;
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = true;
        this.updateDisplay();

        // Limpa o erro após 2 segundos
        setTimeout(() => {
            this.clear();
            this.updateDisplay();
        }, 2000);
    }

    /**
     * Formata o número para exibição
     * @param {string} number - Número a ser formatado
     * @returns {string} - Número formatado
     */
    getDisplayNumber(number) {
        if (number.startsWith('Erro:')) return number;

        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;

        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            // Formata com separador de milhares
            integerDisplay = integerDigits.toLocaleString('pt-BR', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    /**
     * Atualiza o display da calculadora
     */
    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);

        if (this.operation != null) {
            this.previousOperandElement.textContent =
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }
}

// Inicialização da calculadora quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    const previousOperandElement = document.querySelector('[data-previous-operand]');
    const currentOperandElement = document.querySelector('[data-current-operand]');
    const calculator = new Calculator(previousOperandElement, currentOperandElement);

    // Event Listeners para botões de números
    document.querySelectorAll('[data-number]').forEach(button => {
        button.addEventListener('click', () => {
            calculator.appendNumber(button.dataset.number);
            calculator.updateDisplay();
        });
    });

    // Event Listeners para botões de ação
    document.querySelectorAll('[data-action]').forEach(button => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;

            switch (action) {
                case 'add':
                    calculator.chooseOperation('+');
                    break;
                case 'subtract':
                    calculator.chooseOperation('-');
                    break;
                case 'multiply':
                    calculator.chooseOperation('×');
                    break;
                case 'divide':
                    calculator.chooseOperation('/');
                    break;
                case 'equals':
                    calculator.calculate();
                    break;
                case 'clear':
                    calculator.clear();
                    break;
                case 'delete':
                    calculator.delete();
                    break;
            }

            calculator.updateDisplay();
        });
    });

    // Suporte a teclado
    document.addEventListener('keydown', (e) => {
        // Números e ponto decimal
        if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
            calculator.appendNumber(e.key);
            calculator.updateDisplay();
        }

        // Operações
        if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            const operationMap = {
                '+': '+',
                '-': '-',
                '*': '×',
                '/': '/'
            };
            calculator.chooseOperation(operationMap[e.key]);
            calculator.updateDisplay();
        }

        // Enter ou = para calcular
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            calculator.calculate();
            calculator.updateDisplay();
        }

        // Escape para limpar
        if (e.key === 'Escape') {
            calculator.clear();
            calculator.updateDisplay();
        }

        // Backspace para apagar
        if (e.key === 'Backspace') {
            calculator.delete();
            calculator.updateDisplay();
        }
    });

    // Atualiza o display inicial
    calculator.updateDisplay();
});
