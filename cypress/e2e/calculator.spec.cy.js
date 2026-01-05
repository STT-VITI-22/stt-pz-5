describe('E2E tests for Calculator App', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
    cy.clearLocalStorage();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('should check expression 2+9-6 and its result', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '2+9-6');

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('should check complex expression 1+2+3+4-5-6-7-8-9', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-4"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-7"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-8"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-9"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-25');
  });

  it('should check division 10/10', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1');
  });

  it('should check multiplication 0.5*10', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-multiply"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('should check negative decimal -0.1*99', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus-minus"]').click(); 

    cy.get('[data-test="btn-multiply"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-9"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-9.9');
  });

  it('should calculate 10 percent of 1,000', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();

    cy.get('[data-test="btn-multiply"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();

    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '100');
  });

  it('should check clear button', () => {
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '99');

    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('should check save and paste buttons', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '20');
    cy.get('[data-test="btn-save"]').click();

    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');

    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '20');
  });

    it('should toggle theme correctly', () => {
    // Початкова тема
    cy.get('body').should('have.class', 'theme-one');

    // Перемикаємо на другу тему
    cy.get('[data-test="btn-theme"]').click();

    // Cypress почекає автоматично (до 4 сек), бо є затримка 500ms
    cy.get('body').should('have.class', 'theme-second');

    // Перемикаємо назад
    cy.get('[data-test="btn-theme"]').click();

    cy.get('body').should('have.class', 'theme-one');

    // Опціонально: перевіряємо localStorage
    cy.window().its('localStorage').invoke('getItem', 'theme').should('eq', 'theme-one');
  });

  it('should handle decimal numbers correctly: 3.14 + 2.86', () => {
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-4"]').click();

    cy.get('[data-test="btn-plus"]').click();

    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-8"]').click();
    cy.get('[data-test="btn-6"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '6');
  });


  it('should toggle sign with +/- button multiple times', () => {
    cy.get('[data-test="btn-7"]').click();
    cy.get('[data-test="btn-7"]').click();

    cy.get('[data-test="btn-plus-minus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-77');

    cy.get('[data-test="btn-plus-minus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '77');

    cy.get('[data-test="btn-plus-minus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-77');
  });

  it('should handle zero division correctly (math.js returns Infinity)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');
  });

  it('should calculate power using repeated multiplication: 5*5*5', () => {
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-multiply"]').click();
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-multiply"]').click();
    cy.get('[data-test="btn-5"]').click();

    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '125');
  });

  it('should continue calculation after equals: 10 + 5 = 15, then + 7 = 22', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-5"]').click();
    cy.get('[data-test="btn-equal"]').click(); // 15

    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-7"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '22');
  });

  it('should ignore leading zeros: 000123 should become 123', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-3"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '000123');

    cy.get('[data-test="btn-equal"]').click(); // math.evaluate('000123') → 123
    cy.get('[data-test="dashboard"]').should('have.value', '123');
  });

  it('should handle parentheses via math.js: (2+3)*4', () => {
    // Вводимо вираз з дужками вручну (якщо користувач знає, що можна)
    cy.get('[data-test="dashboard"]').type('(2+3)*4');
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '20');
  });

  it('should save result and paste it into new calculation', () => {
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-equal"]').click(); // 99

    cy.get('[data-test="btn-save"]').click();

    cy.get('[data-test="btn-clr"]').click();

    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '100');
  });

  it('should not allow operator after operator', () => {
    cy.get('[data-test="btn-4"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-minus"]').click(); // повинен ігнорувати -
    cy.get('[data-test="btn-multiply"]').click(); // повинен ігнорувати *

    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '10'); // 4 + 6
  });
});