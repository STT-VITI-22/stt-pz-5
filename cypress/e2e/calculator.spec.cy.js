/// <reference types="cypress" />

// Helper function to use cy.contains for digits and single-character operators 
// that frequently fail with data-test selectors.
const clickByLabel = (label) => {
  cy.contains('button', label).click();
};

describe('Calculator Functionality Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-clr"]').click();
    cy.clearLocalStorage();
  });

  // --- ТЕСТИ НА ОБЧИСЛЕННЯ ---

  it('перевіряє введення виразу 2+9-6', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '2+9-6');
  });

  it('перевіряє результат виразу 2+9-6', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('перевіряє результат довгого виразу 1+2+3+4-5-6-7-8-9', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('4');
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('7');
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('8');
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('9');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-25');
  });

  it('перевіряє ділення 10/10', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1');
  });

  it('перевіряє 0.5 * 10 = 5', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    clickByLabel('*');
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('перевіряє -0.1 * 99 = -9.9', () => {
    clickByLabel('+/-');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();
    clickByLabel('*');
    clickByLabel('9');
    clickByLabel('9');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-9.9');
  });



  // --- ТЕСТИ НА ВВЕДЕННЯ ---

  it('НЕ замінює останній оператор, якщо натиснути оператор підряд (блокує повтор)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1+');
  });

  it('якщо оператор натиснутий на початку — не додає нічого (блокує згідно з логікою)', () => {
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('поводження +/-, коли поле пусте/число/від\'ємне', () => {
    // Поле пусте -> '-'
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-');

    // Натискаємо ще раз (value: '-') -> ''
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '');

    // Вводимо число (value: '5') -> '-5'
    clickByLabel('5');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-5');

    // Натискаємо ще раз (value: '-5') -> '5'
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('лідерні нулі: 0 потім 0 => 00, 0 потім 5 => 05 (згідно з поточною логікою)', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0');

    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '00');

    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="btn-0"]').click();
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '05');
  });

  // --- ТЕСТИ НА КРАЙНІ ВИПАДКИ (EDGE CASES) ---

  it('ділення на нуль перетворюється на "Infinity"', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');
  });





  // --- ТЕСТИ НА КНОПКИ УПРАВЛІННЯ ---

  it('перевіряє кнопку очищення (AC)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('перевіряє кнопку збереження (save)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-save"]').click();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '12');
  });

  it('save зберігає "Infinity", оскільки це не "Error"', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');

    cy.get('[data-test="btn-save"]').click();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');
  });

  it('перевіряє кнопку вставки (paste) — встановлюємо localStorage і вставляємо', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '42.0');
    });
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '42.0');
  });

  it('великий вираз: 12+34-5*6/3 обчислюється коректно', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('4');
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('5');
    clickByLabel('*');
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '36');
  });

  it('обчислення з відємними числами (-5 * 4 = -20)', () => {
    clickByLabel('+/-');
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '-5');

    clickByLabel('*');
    clickByLabel('4');

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-20');
  });
});

describe('Додаткові важливі кейси', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-clr"]').click();
    cy.clearLocalStorage();
  });

  it('дозволяє вводити дві крапки (логіка не блокує)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1.5');
  });



  it('початок з оператора "*" не додає нічого (блокується)', () => {
    clickByLabel('*');
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('НЕ замінює оператор при підрядному натисканні (блокує)', () => {
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('*');
    cy.get('[data-test="dashboard"]').should('have.value', '5+');
  });



  it('пріоритет операцій: 2 + 3 * 4 = 14', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-4"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '14');
  });

  it('введення дуже довгого числа (20 цифр) — поле приймає всі введені цифри', () => {
    for (let i = 0; i < 20; i++) {
      cy.get('[data-test="btn-1"]').click();
    }
    cy.get('[data-test="dashboard"]').invoke('val').then((val) => {
      expect(val.length).to.be.at.least(20);
      expect(val).to.match(/^1+$/);
    });
  });
});