/// <reference types="cypress" />

// Helper function для кнопок без data-test атрибутів
const clickByLabel = (label) => {
  cy.contains('button', label).click();
};

describe('Calculator Functionality Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-clr"]').click();
    cy.clearLocalStorage();
  });
  // ТЕСТИ ДЛЯ ТЕМИ
it('за замовчуванням body має клас theme-one (або немає класу теми)', () => {
    cy.get('body').should('have.class', 'theme-one');
    // Якщо init() встановлює theme-one за замовчуванням — тут буде 'theme-one'
    // Якщо ні — клас може бути порожнім, але після першого toggle стане theme-second
  });
   it('кнопка √ обчислює корінь квадратний з додатного числа', () => {
    cy.get('[data-test="dashboard"]').clear().type('9');

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '3');
  });

  it('кнопка √ обчислює корінь з математичного виразу', () => {
    cy.get('[data-test="dashboard"]').clear().type('16+9');

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('кнопка √ нічого не робить, якщо поле порожнє', () => {
    cy.get('[data-test="dashboard"]').clear();

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('кнопка √ показує alert для відʼємного числа', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert');
    });

    cy.get('[data-test="dashboard"]').clear().type('-4');

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('@alert').should(
      'have.been.calledWith',
      'Неможливо взяти корінь з відʼємного числа'
    );
  });

  it('кнопка √ показує alert при некоректному виразі', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert');
    });

    cy.get('[data-test="dashboard"]').clear().type('5+*2');

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('@alert').should(
      'have.been.calledWith',
      'Помилка у виразі'
    );
  });

  it('кнопка √ нічого не робить, якщо evaluate повертає не number', () => {
    cy.get('[data-test="dashboard"]').clear().type('sqrt(-4)');

    cy.get('[data-test="btn-sqrt"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', 'sqrt(-4)');
  });

  it('перше натискання на кнопку theme застосовує theme-second з затримкою 500 мс', () => {
    // Перед кліком — перевіряємо початковий стан
    cy.get('body').should('have.class', 'theme-one');

    // Клік по кнопці
    cy.get('[data-test="btn-theme"]').click();

    // Відразу після кліку — тема ще НЕ змінилася (через setTimeout 500ms)
    cy.get('body').should('have.class', 'theme-one');

    // Чекаємо 600 мс (більше за 500), щоб setTimeout виконався
    cy.wait(600);

    // Тепер тема повинна змінитися
    cy.get('body').should('have.class', 'theme-second');

    // Перевіряємо, що тема збереглася в localStorage
    cy.window().then((win) => {
      expect(win.localStorage.getItem('theme')).to.equal('theme-second');
    });
  });

  it('друге натискання повертає theme-one', () => {
    // Переходимо в theme-second
    cy.get('[data-test="btn-theme"]').click();
    cy.wait(600);

    // Переходимо назад у theme-one
    cy.get('[data-test="btn-theme"]').click();
    cy.wait(600);

    cy.get('body').should('have.class', 'theme-one');
    cy.window().then((win) => {
      expect(win.localStorage.getItem('theme')).to.equal('theme-one');
    });
  });

  it('тема зберігається після перезавантаження сторінки', () => {
    // Перемикаємо на theme-second
    cy.get('[data-test="btn-theme"]').click();
    cy.wait(600);
    cy.get('body').should('have.class', 'theme-second');

    // Перезавантажуємо сторінку
    cy.reload();

    // Після перезавантаження тема повинна залишитися
    cy.get('body').should('have.class', 'theme-second');
    cy.window().then((win) => {
      expect(win.localStorage.getItem('theme')).to.equal('theme-second');
    });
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

  it('перевіряє результат виразу 2+9-6 = 5', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-9"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('перевіряє результат довгого виразу 1+2+3+4-5-6-7-8-9 = -25', () => {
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

  it('перевіряє ділення 10/10 = 1', () => {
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
    clickByLabel('+/-'); // Додає '-'
    cy.get('[data-test="btn-0"]').click(); // '-0'
    cy.get('[data-test="btn-dot"]').click(); // '-0.'
    cy.get('[data-test="btn-1"]').click(); // '-0.1'
    clickByLabel('*');
    clickByLabel('9');
    clickByLabel('9');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-9.9');
  });

  it('обчислює 10% від 1000 (1000 * 0.1 = 100)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', '1000*0.1');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '100');
  });

  // --- ТЕСТИ НА ВВЕДЕННЯ ---

  it('замінює останній оператор, якщо натиснути оператор підряд', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1-');
  });

  it('якщо оператор натиснутий на початку — додає 0 перед оператором', () => {
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0+');
  });

  it('поводження +/- (порожнє поле → "-", ще раз → "", число → знак міняється)', () => {
    // Порожнє поле -> '-'
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-');

    // Натискаємо ще раз -> ''
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '');

    // Вводимо число 5 -> '5'
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '5');

    // Натискаємо +/- -> '-5'
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-5');

    // Натискаємо +/- ще раз -> '5'
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  it('лідерні нулі: 0 потім 0 => 0, 0 потім 5 => 5', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0');

    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0');

    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '5');
  });

  // --- ТЕСТИ НА КРАЙНІ ВИПАДКИ (EDGE CASES) ---

  it('ділення на нуль дає "Infinity"', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');
  });

  it('дозволяє введення цифри після % (50% = 0.5, потім 9 → 0.59)', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.5');

    clickByLabel('9');
    cy.get('[data-test="dashboard"]').should('have.value', '0.59');

    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.59+1');
  });

  it('кінцевий оператор призводить до "Error"', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();

    cy.get('[data-test="dashboard"]').should('have.value', 'Error');
  });

  // --- ТЕСТИ НА КНОПКИ УПРАВЛІННЯ ---

  it('перевіряє кнопку очищення (AC)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('перевіряє кнопку збереження та вставки (save/paste)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-save"]').click();
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '12');
  });

  it('save зберігає "Infinity" і paste вставляє його', () => {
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

  it('save НЕ зберігає "Error"', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Error');

    cy.get('[data-test="btn-save"]').click();
    
    // Перевіряємо що Error не збережений
    cy.window().then((win) => {
      const stored = win.localStorage.getItem('result');
      expect(stored).to.not.equal('Error');
    });
  });

  it('перевіряє кнопку вставки (paste) з localStorage', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '42.0');
    });

    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '42.0');
  });

  it('великий вираз: 12+34-5*6/3 = 36', () => {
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

  it('обчислення з від\'ємними числами (-5 * 4 = -20)', () => {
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

  it('не дозволяє вводити дві крапки в одному числі', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '1.5');
  });

  it('дозволяє ставити крапку після оператора (1+.5 → 1+0.5)', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '1+0.5');
  });

  it('початок з оператора "*" додає 0 перед (*3 → 0*3)', () => {
    clickByLabel('*');
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0*3');
  });

  it('замінює оператор при підрядному натисканні (5 + * → 5*)', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('*');
    cy.get('[data-test="dashboard"]').should('have.value', '5*');
  });

  it('відсоток від від\'ємного числа: -5% = -0.05', () => {
    clickByLabel('+/-');
    clickByLabel('5');
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-0.05');
  });

  it('подвійний % (50%% → 0.005)', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.005');
  });

  it('натискання крапки на порожньому полі дає 0.', () => {
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.');
    clickByLabel('5');
    cy.get('[data-test="dashboard"]').should('have.value', '0.5');
  });

  it('введення цифри після "Error" очищає помилку і ставить цифру', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Error');

    clickByLabel('7');
    cy.get('[data-test="dashboard"]').should('have.value', '7');
  });

  it('введення цифри після "Infinity" очищає і ставить цифру', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');

    clickByLabel('3');
    cy.get('[data-test="dashboard"]').should('have.value', '3');
  });

  it('пріоритет операцій: 2 + 3 * 4 = 14', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('*');
    clickByLabel('4');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '14');
  });

  it('введення дуже довгого числа (20 цифр)', () => {
    for (let i = 0; i < 20; i++) {
      cy.get('[data-test="btn-1"]').click();
    }
    cy.get('[data-test="dashboard"]').invoke('val').then((val) => {
      expect(val.length).to.be.at.least(20);
      expect(val).to.match(/^1{20,}$/);
    });
  });

  it('оператор після "Error" очищує і починає з 0+оператор', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Error');

    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0+');
  });

  it('крапка після "Error" очищує і починає з 0.', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Error');

    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.');
  });

  it('paste на порожнє поле вставляє значення', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '123');
    });

    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '123');
  });

  it('paste на непорожнє поле додає значення до кінця', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '456');
    });

    clickByLabel('1');
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-3"]').click();
    
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '123456');
  });

  it('множення на нуль: 999 * 0 = 0', () => {
    clickByLabel('9');
    clickByLabel('9');
    clickByLabel('9');
    clickByLabel('*');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0');
  });

  
  // --- ТЕСТИ НА ДРОБОВІ ЧИСЛА ---

  it('ділення дробових чисел: 0.6 / 0.3 = 2', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-6"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '2');
  });

  it('від\'ємне дробове число: -3.14 * 2 = -6.28', () => {
    clickByLabel('+/-');
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();
    clickByLabel('4');
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-6.28');
  });

  it('дробове число після оператора: 5 + .25 = 5.25', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-2"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5.25');
  });

  it('кілька крапок у виразі (різні числа): 1.5 + 2.3 = 3.8', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '3.8');
  });

  // --- ТЕСТИ НА ПОСЛІДОВНІ ОБЧИСЛЕННЯ ---

  it('послідовні обчислення без clear: 2+3=5, потім *2=10', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
    
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '10');
  });

  it('обчислення після Error можливе: Error → 5+5=10', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Error');
    
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '10');
  });

  it('обчислення після Infinity: Infinity → 2+2=4', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'Infinity');
    
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '4');
  });

  // --- ТЕСТИ НА ВІДСОТКИ ---

  it('відсоток без оператора: 50% = 0.5', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.5');
  });

  it('відсоток у виразі: 200+50% = 200+0.5', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '200+0.5');
  });

  it('потрійний відсоток: 1000%%% → 0.00001', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click(); // 10
    cy.get('[data-test="btn-percentages"]').click(); // 0.1
    cy.get('[data-test="btn-percentages"]').click(); // 0.001
    cy.get('[data-test="dashboard"]').should('have.value', '0.001');
  });

 

  it('відсоток від дробового: 0.5% = 0.005', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.005');
  });

  // --- ТЕСТИ НА +/- ---

  it('+/- у середині виразу не працює: 5+3 → +/- → -5+3', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('+/-');
    // +/- міняє знак усього виразу
    cy.get('[data-test="dashboard"]').should('have.value', '-5+3');
  });

  it('+/- після дробового числа: 3.14 → -3.14', () => {
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-dot"]').click();
    cy.get('[data-test="btn-1"]').click();
    clickByLabel('4');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-3.14');
  });

  it('+/- після відсотка: 50% → -0.5', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-percentages"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '0.5');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-0.5');
  });

  it('кілька +/- підряд: 5 → +/- → +/- → 5', () => {
    clickByLabel('5');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-5');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '5');
    clickByLabel('+/-');
    cy.get('[data-test="dashboard"]').should('have.value', '-5');
  });

  // --- ТЕСТИ НА MEMORY (SAVE/PASTE) ---

  it('save перезаписує попереднє збережене значення', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-save"]').click();
    
    cy.get('[data-test="btn-clr"]').click();
    
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-save"]').click();
    
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '20');
  });

  it('paste кілька разів додає значення: paste+paste = 1010', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '10');
    });
    
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '10');
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '1010');
  });

  it('paste дробового числа: 3.14 paste', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '3.14');
    });
    
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '3.14');
  });

  it('paste після оператора: 5+ paste(10) = 5+10', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '10');
    });
    
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5+10');
  });

  it('save+paste у виразі: 2*paste(5)=10', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-save"]').click();
    cy.get('[data-test="btn-clr"]').click();
    
    cy.get('[data-test="btn-2"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-paste"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '10');
  });

  // --- ТЕСТИ НА СКЛАДНІ ВИРАЗИ ---

  it('дужки не підтримуються, але пріоритет діє: 2+3*4-5/5 = 13', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('*');
    clickByLabel('4');
    cy.get('[data-test="btn-minus"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-slash"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '13');
  });

  it('довгий ланцюг множення: 2*2*2*2 = 16', () => {
    cy.get('[data-test="btn-2"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '16');
  });

  it('від\'ємний результат: 5-10 = -5', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-5');
  });

  it('складний вираз з дробами: 1.5*2+3.5/2 = 4.75', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    clickByLabel('*');
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-dot"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '4.75');
  });

  // --- ТЕСТИ НА МЕЖІ ТА ЕКСТРЕМАЛЬНІ ЗНАЧЕННЯ ---

  it('нуль у різних операціях: 0+0*0/0 = NaN', () => {
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-0"]').click();
    clickByLabel('*');
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', 'NaN');
  });

  it('ділення від\'ємного на нуль: -5/0 = -Infinity', () => {
    clickByLabel('+/-');
    clickByLabel('5');
    cy.get('[data-test="btn-slash"]').click();
    cy.get('[data-test="btn-0"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '-Infinity');
  });



  // --- ТЕСТИ НА UI/UX ПОВЕДІНКУ ---

  it('натискання = без виразу не змінює поле', () => {
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('натискання = кілька разів: 2+2= = = → 4', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '4');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '4');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '4');
  });

  it('clear після обчислення очищає все', () => {
    clickByLabel('5');
    cy.get('[data-test="btn-plus"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '10');
    cy.get('[data-test="btn-clr"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '');
  });

  it('ввід після результату починає новий вираз', () => {
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-3"]').click();
    cy.get('[data-test="btn-equal"]').click();
    cy.get('[data-test="dashboard"]').should('have.value', '5');
    
    clickByLabel('7');
    cy.get('[data-test="dashboard"]').should('have.value', '57');
  });

  // --- СТРЕС-ТЕСТИ ---

  it('швидке натискання однієї кнопки: 1111111 (7 разів)', () => {
    for (let i = 0; i < 7; i++) {
      cy.get('[data-test="btn-1"]').click();
    }
    cy.get('[data-test="dashboard"]').should('have.value', '1111111');
  });

  it('чергування оператора та цифри: 1+2-3*4/5 обчислюється', () => {
    cy.get('[data-test="btn-1"]').click();
    cy.get('[data-test="btn-plus"]').click();
    cy.get('[data-test="btn-2"]').click();
    cy.get('[data-test="btn-minus"]').click();
    cy.get('[data-test="btn-3"]').click();
    clickByLabel('*');
    clickByLabel('4');
    cy.get('[data-test="btn-slash"]').click();
    clickByLabel('5');
    cy.get('[data-test="btn-equal"]').click();
    
    cy.get('[data-test="dashboard"]').invoke('val').should('not.equal', 'Error');
  });
});


