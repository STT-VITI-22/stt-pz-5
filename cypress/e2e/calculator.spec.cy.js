describe('e2e test for calculator app', () => {
  let btn1, btn2, btn3, btn4, btn5, btn6, btn7, btn8, btn9, btn0;
  let btnPlus, btnMinus, btnEqual, btnDot, btnSlash, btnMultiply, btnPercentages, btnPlusMinus, btnClr, btnSave, btnPaste, btnTheme;
  let dashboard;

  beforeEach(() => {
    cy.visit('http://localhost:3000/');

    cy.get('[data-test="dashboard"]').then(($el) => {
      dashboard = $el;
    });

    cy.get('[data-test="btn-1"]').then(($el) => {
      btn1 = $el;
    });
    cy.get('[data-test="btn-2"]').then(($el) => {
      btn2 = $el;
    });
    cy.get('[data-test="btn-3"]').then(($el) => {
      btn3 = $el;
    });
    cy.get('[data-test="btn-4"]').then(($el) => {
      btn4 = $el;
    });
    cy.get('[data-test="btn-5"]').then(($el) => {
      btn5 = $el;
    });
    cy.get('[data-test="btn-6"]').then(($el) => {
      btn6 = $el;
    });
    cy.get('[data-test="btn-7"]').then(($el) => {
      btn7 = $el;
    });
    cy.get('[data-test="btn-8"]').then(($el) => {
      btn8 = $el;
    });
    cy.get('[data-test="btn-9"]').then(($el) => {
      btn9 = $el;
    });
    cy.get('[data-test="btn-0"]').then(($el) => {
      btn0 = $el;
    });

    cy.get('[data-test="btn-plus"]').then(($el) => {
      btnPlus = $el;
    });
    cy.get('[data-test="btn-minus"]').then(($el) => {
      btnMinus = $el;
    });
    cy.get('[data-test="btn-equal"]').then(($el) => {
      btnEqual = $el;
    });
    cy.get('[data-test="btn-dot"]').then(($el) => {
      btnDot = $el;
    });
    cy.get('[data-test="btn-slash"]').then(($el) => {
      btnSlash = $el;
    });
    cy.get('[data-test="btn-multiply"]').then(($el) => {
      btnMultiply = $el;
    });
    cy.get('[data-test="btn-percentages"]').then(($el) => {
      btnPercentages = $el;
    });
    cy.get('[data-test="btn-plus-minus"]').then(($el) => {
      btnPlusMinus = $el;
    });
    cy.get('[data-test="btn-clr"]').then(($el) => {
      btnClr = $el;
    });
    cy.get('[data-test="btn-save"]').then(($el) => {
      btnSave = $el;
    });
    cy.get('[data-test="btn-paste"]').then(($el) => {
      btnPaste = $el;
    });
    cy.get('[data-test="btn-theme"]').then(($el) => {
      btnTheme = $el;
    });
  });

  it('should check expression 2+9-6', () => {
    btn2.click();
    btnPlus.click();
    btn9.click();
    btnMinus.click();
    btn6.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('2+9-6');
    });
  });

  it('should check result of expression 2+9-6', () => {
    btn2.click();
    btnPlus.click();
    btn9.click();
    btnMinus.click();
    btn6.click();
    btnEqual.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('5');
    });
  });

  it('should check result of expression 1+2+3+4-5-6-7-8-9', () => {
    btn1.click();
    btnPlus.click();
    btn2.click();
    btnPlus.click();
    btn3.click();
    btnPlus.click();
    btn4.click();
    btnMinus.click();
    btn5.click();
    btnMinus.click();
    btn6.click();
    btnMinus.click();
    btn7.click();
    btnMinus.click();
    btn8.click();
    btnMinus.click();
    btn9.click();
    btnEqual.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('-25');
    });
  });

  it('should check result expression 10/10', () => {
    btn1.click();
    btn0.click();
    btnSlash.click();
    btn1.click();
    btn0.click();
    btnEqual.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('1');
    });
  });

  it('should check result expression 0.5*10', () => {
    btn0.click()
    btnDot.click();
    btn5.click();
    btnMultiply.click();
    btn1.click();
    btn0.click();
    btnEqual.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('5');
    });
  });

  it('should calculate 1% of a number', () => {
    btn5.click();
    btn0.click();
    btn0.click();
    btnPercentages.click();
    btnEqual.click()
    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('5');
    });
  });

  it('should calculate 1% of a decimal number', () => {
    btn0.click()
    btnDot.click();
    btn5.click();
    btnPercentages.click();
    btnEqual.click()
    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('0.005');
    });
  });

  it('should do nothing when dashboard is empty', () => {
    btnPercentages.click();
    
    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('');
    });
  });
  

  it('should check clear button', () => {
    btn5.click();
    btnClr.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('');
    });
  });

  it('should check save button', () => {
    btn7.click();
    btnSave.click();

    cy.wrap(localStorage.getItem('result')).should('equal', '7');
  });

  it('should check paste button', () => {
    localStorage.setItem('result', '25');
    btnPaste.click();

    cy.wrap(dashboard).invoke('val').then((val) => {
      expect(val).to.equal('25');
    });
  });

  it('should check change theme, toggle theme button', () => {
    btnTheme.click();

    cy.wrap(localStorage.getItem('theme')).then((theme) => {
      expect(theme).to.match(/theme-(one|second)/);
    });
  });
});
