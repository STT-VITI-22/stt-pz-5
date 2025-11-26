describe('e2e test for calculator app', () => {

  beforeEach(() => {
    cy.visit('http://localhost:3000/');
  });

  describe('Basic Arithmetic Operations', () => {
    it('Should perform simple addition (2 + 3 = 5)', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-3"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '5');
    });

    it('Should perform simple subtraction (9 - 4 = 5)', () => {
      cy.get('[data-test="btn-9"]').click();
      cy.get('[data-test="btn-minus"]').click();
      cy.get('[data-test="btn-4"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '5');
    });

    it('Should perform simple multiplication (5 * 6 = 30)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-multiply"]').click();
      cy.get('[data-test="btn-6"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '30');
    });

    it('Should perform simple division (8 / 2 = 4)', () => {
      cy.get('[data-test="btn-8"]').click();
      cy.get('[data-test="btn-slash"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '4');
    });

    it('Should handle decimal addition (0.1 + 0.2)', () => {
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-dot"]').click();
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-dot"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').then(parseFloat).should('be.closeTo', 0.3, 0.000001);
    });
  });

  describe('Order of Operations', () => {
    it('Should respect multiplication priority over addition (2 + 2 * 2 = 6)', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-multiply"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '6');
    });

    it('Should respect division priority over subtraction (10 - 6 / 2 = 7)', () => {
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-minus"]').click();
      cy.get('[data-test="btn-6"]').click();
      cy.get('[data-test="btn-slash"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '7');
    });

    it('Should calculate long expression (1+2+3+4-5)', () => {
      const clicks = ['1', 'plus', '2', 'plus', '3', 'plus', '4', 'minus', '5', 'equal'];
      clicks.forEach(action => {
         const selector = `[data-test="btn-${action}"]`; 
         cy.get(selector).click();
      });
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '5');
    });
  });

  describe('Zero and Negative Numbers', () => {
    it('Should handle multiplication by zero (5 * 0 = 0)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-multiply"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '0');
    });

    it('Should allow starting with a negative number (-5 + 3 = -2)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-plus-minus"]').click();
      
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-3"]').click();
      cy.get('[data-test="btn-equal"]').click();
      
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '-2');
    });

    it('Should multiply two negative numbers (-2 * -3 = 6)', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-plus-minus"]').click();
      cy.get('[data-test="btn-multiply"]').click();
      cy.get('[data-test="btn-3"]').click();
      cy.get('[data-test="btn-plus-minus"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '6');
    });

    it('Should check +/- toggle button (Unary operator)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-plus-minus"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').then(val => {
         expect(val).to.include('-5'); 
      });
      cy.get('[data-test="btn-plus-minus"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').then(parseFloat).should('equal', 5);
    });
  });

  describe('Edge Cases & Errors', () => {
    it('Should handle division by zero (Infinity)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-slash"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-equal"]').click();
      
      cy.get('[data-test="dashboard"]').invoke('val').should('match', /Infinity|Error/);
    });

    it('Should handle multiple decimal points gracefully (1.2.3)', () => {
      cy.on('uncaught:exception', () => false);

      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-dot"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-dot"]').click();
      cy.get('[data-test="btn-3"]').click();
      
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').should('exist');
    });

    it('Should ignore multiple operator presses (5 ++ 2)', () => {
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      
      cy.get('[data-test="dashboard"]').invoke('val').then(parseFloat).should('equal', 7);
    });

    it('Should handle leading zeros correctly (007 -> 7)', () => {
       cy.get('[data-test="btn-0"]').click();
       cy.get('[data-test="btn-0"]').click();
       cy.get('[data-test="btn-7"]').click();
       cy.get('[data-test="btn-equal"]').click();
       cy.get('[data-test="dashboard"]').invoke('val').then(parseFloat).should('equal', 7);
    });
    
    it('Should divide number by itself (7 / 7 = 1)', () => {
       cy.get('[data-test="btn-7"]').click();
       cy.get('[data-test="btn-slash"]').click();
       cy.get('[data-test="btn-7"]').click();
       cy.get('[data-test="btn-equal"]').click();
       cy.get('[data-test="dashboard"]').invoke('val').should('equal', '1');
    });
  });

  describe('Clear Functions', () => {
    it('Should clear entered digits', () => {
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-clr"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('be.empty');
    });

    it('Should clear calculation result', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="btn-clr"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('be.empty');
    });
    
    it('Should allow new calculation after Clear', () => {
      cy.get('[data-test="btn-9"]').click();
      cy.get('[data-test="btn-clr"]').click();
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '10');
    });
  });

  describe('Memory and Clipboard', () => {
    it('Should save a single number and paste it', () => {
      cy.get('[data-test="btn-8"]').click();
      cy.get('[data-test="btn-save"]').click();
      cy.get('[data-test="btn-clr"]').click();
      cy.get('[data-test="btn-paste"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '8');
    });

    it('Should save a calculation result and paste it', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="btn-save"]').click();
      cy.get('[data-test="btn-clr"]').click();
      cy.get('[data-test="btn-paste"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '4');
    });

    it('Should allow pasting into an expression (Paste + 5)', () => {
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-save"]').click();
      cy.get('[data-test="btn-clr"]').click();
      
      cy.get('[data-test="btn-paste"]').click();
      cy.get('[data-test="btn-plus"]').click();
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '15');
    });

    it('Should overwrite saved value', () => {
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-save"]').click();
      cy.get('[data-test="btn-clr"]').click();
      
      cy.get('[data-test="btn-5"]').click();
      cy.get('[data-test="btn-save"]').click();
      cy.get('[data-test="btn-clr"]').click();
      
      cy.get('[data-test="btn-paste"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '5');
    });

    it('Should NOT clear memory after AC (Clear) button is pressed', () => {
        cy.get('[data-test="btn-9"]').click();
        cy.get('[data-test="btn-9"]').click();
        cy.get('[data-test="btn-9"]').click();
        cy.get('[data-test="btn-save"]').click();
        
        cy.get('[data-test="btn-clr"]').click();
        cy.get('[data-test="btn-1"]').click();
        cy.get('[data-test="btn-clr"]').click();

        cy.get('[data-test="btn-paste"]').click();
        cy.get('[data-test="dashboard"]').invoke('val').should('equal', '999');
    });
  });

  describe('Percentage Logic', () => {
    it('Should calculate simple percentage (200 * 10%)', () => {
      cy.get('[data-test="btn-2"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-multiply"]').click();
      cy.get('[data-test="btn-1"]').click();
      cy.get('[data-test="btn-0"]').click();
      cy.get('[data-test="btn-percentages"]').click();
      cy.get('[data-test="btn-equal"]').click();
      cy.get('[data-test="dashboard"]').invoke('val').should('equal', '20');
    });

    it('Should calculate decimal percentage (50 * 50%)', () => {
       cy.get('[data-test="btn-5"]').click();
       cy.get('[data-test="btn-0"]').click();
       cy.get('[data-test="btn-multiply"]').click();
       cy.get('[data-test="btn-5"]').click();
       cy.get('[data-test="btn-0"]').click();
       cy.get('[data-test="btn-percentages"]').click();
       cy.get('[data-test="btn-equal"]').click();
       cy.get('[data-test="dashboard"]').invoke('val').should('equal', '25');
    });
  });

  describe('UI & Validation', () => {
    it('Should handle invalid input (letters)', () => {
        cy.on('uncaught:exception', () => false);
        cy.get('[data-test="dashboard"]').type('abc', {force: true});
        cy.get('[data-test="btn-equal"]').click();
        cy.get('[data-test="dashboard"]').invoke('val').should('match', /(NaN|Error|undefined|abc|^$)/);
    });
  });
  
  describe('Complex Chained Calculations', () => {
    it('Should allow using result in next calculation (5 + 5 = 10 -> + 5 = 15)', () => {
        cy.get('[data-test="btn-5"]').click();
        cy.get('[data-test="btn-plus"]').click();
        cy.get('[data-test="btn-5"]').click();
        cy.get('[data-test="btn-equal"]').click();
        
        cy.get('[data-test="btn-plus"]').click();
        cy.get('[data-test="btn-5"]').click();
        cy.get('[data-test="btn-equal"]').click();
        
        cy.get('[data-test="dashboard"]').invoke('val').should('equal', '15');
    });

    it('Should handle large numbers', () => {
        const zeros = new Array(6).fill(null);
        cy.get('[data-test="btn-1"]').click();
        zeros.forEach(() => cy.get('[data-test="btn-0"]').click());
        cy.get('[data-test="btn-plus"]').click();
        cy.get('[data-test="btn-1"]').click();
        cy.get('[data-test="btn-equal"]').click();
        cy.get('[data-test="dashboard"]').invoke('val').should('equal', '1000001');
    });

     it('Should handle small decimal multiplication (0.01 * 0.01)', () => {
        cy.get('[data-test="btn-0"]').click();
        cy.get('[data-test="btn-dot"]').click();
        cy.get('[data-test="btn-0"]').click();
        cy.get('[data-test="btn-1"]').click();
        
        cy.get('[data-test="btn-multiply"]').click();
        
        cy.get('[data-test="btn-0"]').click();
        cy.get('[data-test="btn-dot"]').click();
        cy.get('[data-test="btn-0"]').click();
        cy.get('[data-test="btn-1"]').click();
        
        cy.get('[data-test="btn-equal"]').click();
        cy.get('[data-test="dashboard"]').invoke('val').then(parseFloat).should('be.closeTo', 0.0001, 0.0000001);
    });
  });

});