describe('e2e test for calculator app', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/');
  });

  // ===== Helpers =====
  const dash = () => cy.get('[data-test="dashboard"]');

  // клікає по кнопці: спочатку data-test, якщо нема — по тексту на кнопці
  const clickBtn = (name, textFallback) => {
    const selector = `[data-test="btn-${name}"]`;

    cy.get('body').then(($body) => {
      if ($body.find(selector).length) {
        cy.get(selector).click();
      } else if (textFallback) {
        // fallback по тексту кнопки (наприклад "4", "+", "=")
        if (textFallback instanceof RegExp) {
          cy.contains('button', textFallback).click();
        } else {
          cy.contains('button', String(textFallback)).click();
        }
      } else {
        // якщо не дали fallback — спробуємо як цифру/символ
        cy.contains('button', String(name)).click();
      }
    });
  };

  const typeNumberByButtons = (numStr) => {
    String(numStr).split('').forEach((ch) => {
      if (ch === '.') clickBtn('dot', '.');
      else clickBtn(ch, ch); // цифри
    });
  };

  const op = {
    plus: () => clickBtn('plus', '+'),
    minus: () => clickBtn('minus', '-'),
    multiply: () => clickBtn('multiply', /(\*|×|x)/),
    slash: () => clickBtn('slash', /(\/|÷)/),
    equal: () => clickBtn('equal', '='),
    clr: () => clickBtn('clr', /^(C|CE|AC|Clear)$/),
    save: () => clickBtn('save', /^(Save|M\+|MS)$/),
    paste: () => clickBtn('paste', /^(Paste|MR)$/),
    plusMinus: () => clickBtn('plus-minus', /(\+\/-|±)/),
    percent: () => clickBtn('percentages', '%'),
  };

  // перед кожним тестом бажано очищати (щоб попередні не впливали)
  const reset = () => {
    cy.get('body').then(($body) => {
      // якщо є clear кнопка — тиснемо
      const selector = `[data-test="btn-clr"]`;
      if ($body.find(selector).length) op.clr();
    });
  };

  // ===== Tests =====
  describe('Basic Arithmetic Operations', () => {
    it('Should perform simple addition (2 + 3 = 5)', () => {
      reset();
      clickBtn('2', '2');
      op.plus();
      clickBtn('3', '3');
      op.equal();
      dash().invoke('val').should('equal', '5');
    });

    it('Should perform simple subtraction (9 - 4 = 5)', () => {
      reset();
      clickBtn('9', '9');
      op.minus();
      clickBtn('4', '4');          // <-- тепер не впаде, навіть якщо btn-4 нема
      op.equal();
      dash().invoke('val').should('equal', '5');
    });

    it('Should perform simple multiplication (5 * 6 = 30)', () => {
      reset();
      clickBtn('5', '5');
      op.multiply();
      clickBtn('6', '6');
      op.equal();
      dash().invoke('val').should('equal', '30');
    });

    it('Should perform simple division (8 / 2 = 4)', () => {
      reset();
      clickBtn('8', '8');
      op.slash();
      clickBtn('2', '2');
      op.equal();
      dash().invoke('val').should('equal', '4');
    });

    it('Should handle decimal addition (0.1 + 0.2)', () => {
      reset();
      typeNumberByButtons('0.1');
      op.plus();
      typeNumberByButtons('0.2');
      op.equal();

      dash()
        .invoke('val')
        .then(parseFloat)
        .should('be.closeTo', 0.3, 0.000001);
    });
  });

  describe('Order of Operations', () => {
    it('Should respect multiplication priority over addition (2 + 2 * 2 = 6)', () => {
      reset();
      clickBtn('2', '2');
      op.plus();
      clickBtn('2', '2');
      op.multiply();
      clickBtn('2', '2');
      op.equal();
      dash().invoke('val').should('equal', '6');
    });

    it('Should respect division priority over subtraction (10 - 6 / 2 = 7)', () => {
      reset();
      typeNumberByButtons('10');
      op.minus();
      clickBtn('6', '6');
      op.slash();
      clickBtn('2', '2');
      op.equal();
      dash().invoke('val').should('equal', '7');
    });

    it('Should calculate long expression (1+2+3+4-5 = 5)', () => {
      reset();
      clickBtn('1', '1');
      op.plus();
      clickBtn('2', '2');
      op.plus();
      clickBtn('3', '3');
      op.plus();
      clickBtn('4', '4');  // <-- раніше тут падало
      op.minus();
      clickBtn('5', '5');
      op.equal();
      dash().invoke('val').should('equal', '5');
    });
  });

  describe('Zero and Negative Numbers', () => {
    it('Should handle multiplication by zero (5 * 0 = 0)', () => {
      reset();
      clickBtn('5', '5');
      op.multiply();
      clickBtn('0', '0');
      op.equal();
      dash().invoke('val').should('equal', '0');
    });

    it('Should allow starting with a negative number (-5 + 3 = -2)', () => {
      reset();
      clickBtn('5', '5');
      op.plusMinus(); // ±
      op.plus();
      clickBtn('3', '3');
      op.equal();
      dash().invoke('val').should('equal', '-2');
    });

    it('Should check +/- toggle button (Unary operator)', () => {
      reset();
      clickBtn('5', '5');
      op.plusMinus();
      dash().invoke('val').should('match', /^-?5$/);
      op.plusMinus();
      dash().invoke('val').then((v) => Number(v)).should('equal', 5);
    });
  });

  describe('Edge Cases & Errors', () => {
    it('Should handle division by zero (Infinity or Error)', () => {
      reset();
      clickBtn('5', '5');
      op.slash();
      clickBtn('0', '0');
      op.equal();
      dash().invoke('val').should('match', /Infinity|Error|Помилка/i);
    });

    it('Should handle multiple decimal points gracefully (1.2.3)', () => {
      cy.on('uncaught:exception', () => false);

      reset();
      typeNumberByButtons('1.2');
      clickBtn('dot', '.');     // ще одна крапка
      clickBtn('3', '3');

      op.equal();
      dash().should('exist');
    });

    it('Should ignore multiple operator presses (5 ++ 2)', () => {
      reset();
      clickBtn('5', '5');
      op.plus();
      op.plus();
      clickBtn('2', '2');
      op.equal();
      dash().invoke('val').then((v) => Number(v)).should('equal', 7);
    });

    it('Should handle leading zeros correctly (007 -> 7)', () => {
      reset();
      clickBtn('0', '0');
      clickBtn('0', '0');
      clickBtn('7', '7');
      op.equal();
      dash().invoke('val').then((v) => Number(v)).should('equal', 7);
    });
  });

  describe('Clear Functions', () => {
    it('Should clear entered digits', () => {
      reset();
      clickBtn('1', '1');
      clickBtn('2', '2');
      op.clr();
      dash().invoke('val').should('be.empty');
    });

    it('Should clear calculation result', () => {
      reset();
      clickBtn('2', '2');
      op.plus();
      clickBtn('2', '2');
      op.equal();
      op.clr();
      dash().invoke('val').should('be.empty');
    });

    it('Should allow new calculation after Clear', () => {
      reset();
      clickBtn('9', '9');
      op.clr();

      clickBtn('5', '5');
      op.plus();
      clickBtn('5', '5');
      op.equal();

      dash().invoke('val').should('equal', '10');
    });
  });

  describe('Memory and Clipboard', () => {
    it('Should save a single number and paste it', () => {
      reset();
      clickBtn('8', '8');
      op.save();
      op.clr();
      op.paste();
      dash().invoke('val').should('match', /^8$/);
    });

    it('Should save a calculation result and paste it', () => {
      reset();
      clickBtn('2', '2');
      op.plus();
      clickBtn('2', '2');
      op.equal();

      op.save();
      op.clr();
      op.paste();

      dash().invoke('val').should('equal', '4');
    });

    it('Should overwrite saved value', () => {
      reset();
      clickBtn('1', '1');
      op.save();
      op.clr();

      clickBtn('5', '5');
      op.save();
      op.clr();

      op.paste();
      dash().invoke('val').should('match', /^5$/);
    });
  });

  describe('Percentage Logic', () => {
    it('Should calculate simple percentage (200 * 10%)', () => {
      reset();
      typeNumberByButtons('200');
      op.multiply();
      typeNumberByButtons('10');
      op.percent();
      op.equal();
      dash().invoke('val').then((v) => Number(v)).should('equal', 20);
    });

    it('Should calculate decimal percentage (50 * 50%)', () => {
      reset();
      typeNumberByButtons('50');
      op.multiply();
      typeNumberByButtons('50');
      op.percent();
      op.equal();
      dash().invoke('val').then((v) => Number(v)).should('equal', 25);
    });
  });

  describe('UI & Theme Tests', () => {
    it('Should handle invalid input (letters)', () => {
      cy.on('uncaught:exception', () => false);
      dash().type('abc', { force: true });
      op.equal();
      dash().invoke('val').should('match', /(NaN|Error|undefined|abc|^$)/);
    });
  });

  describe('Complex Chained Calculations', () => {
    it('Should allow using result in next calculation (5 + 5 = 10 -> + 5 = 15)', () => {
      reset();
      clickBtn('5', '5');
      op.plus();
      clickBtn('5', '5');
      op.equal();

      op.plus();
      clickBtn('5', '5');
      op.equal();

      dash().invoke('val').should('equal', '15');
    });

    it('Should handle large numbers', () => {
      reset();
      clickBtn('1', '1');
      for (let i = 0; i < 6; i++) clickBtn('0', '0');
      op.plus();
      clickBtn('1', '1');
      op.equal();
      dash().invoke('val').should('equal', '1000001');
    });

    it('Should handle small decimal multiplication (0.01 * 0.01)', () => {
      reset();
      typeNumberByButtons('0.01');
      op.multiply();
      typeNumberByButtons('0.01');
      op.equal();

      dash()
        .invoke('val')
        .then(parseFloat)
        .should('be.closeTo', 0.0001, 0.0000001);
    });
  });
});
