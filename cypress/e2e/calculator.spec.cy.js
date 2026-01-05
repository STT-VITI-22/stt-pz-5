describe('e2e test for calculator app', () => {
  let bnt1, btn2, btn3, btn4, btn5, btn6, btn7, btn8, btn9, btn0;
  let btnPlus, btnMinus, btnMultiply, btnSlash, btnEqual, dashboard;
  let btnDot, btnClr, btnPlusMinus, btnPercentages, btnSave, btnPaste, btnTheme;

  before(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-0"]').then(($el) => {
      btn0 = $el
    });
    cy.get('[data-test="btn-1"]').then(($el) => {
      bnt1 = $el
    });
    cy.get('[data-test="btn-2"]').then(($el) => {
      btn2 = $el
    });
    cy.contains('button', '3').then(($el) => {
      btn3 = $el
    });
    cy.contains('button', '4').then(($el) => {
      btn4 = $el
    });
    cy.contains('button', '5').then(($el) => {
      btn5 = $el
    });
    cy.get('[data-test="btn-6"]').then(($el) => {
      btn6 = $el
    });
    cy.contains('button', '7').then(($el) => {
      btn7 = $el
    });
    cy.contains('button', '8').then(($el) => {
      btn8 = $el
    });
    cy.get('[data-test="btn-9"]').then(($el) => {
      btn9 = $el
    });
    cy.get('[data-test="btn-plus"]').then(($el) => {
      btnPlus = $el
    });
    cy.get('[data-test="btn-minus"]').then(($el) => {
      btnMinus = $el
    });
    cy.get('[data-test="btn-multiply"]').then(($el) => {
      btnMultiply = $el
    });
    cy.get('[data-test="btn-slash"]').then(($el) => {
      btnSlash = $el
    });
    cy.get('[data-test="btn-dot"]').then(($el) => {
      btnDot = $el
    });
    cy.get('[data-test="btn-equal"]').then(($el) => {
      btnEqual = $el
    });
    cy.get('[data-test="btn-clr"]').then(($el) => {
      btnClr = $el
    });
    cy.get('[data-test="btn-plus-minus"]').then(($el) => {
      btnPlusMinus = $el
    });
    cy.get('[data-test="btn-percentages"]').then(($el) => {
      btnPercentages = $el
    });
    cy.get('[data-test="btn-save"]').then(($el) => {
      btnSave = $el
    });
    cy.get('[data-test="btn-paste"]').then(($el) => {
      btnPaste = $el
    });
    cy.get('[data-test="btn-theme"]').then(($el) => {
      btnTheme = $el
    });
    cy.get('[data-test="dashboard"]').then(($el) => {
      dashboard = $el
    });
  });

  it('should check expression 2+9-6', () => {
    cy.wrap(btn2).click()
    cy.wrap(btnPlus).click()
    cy.wrap(btn9).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn6).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('2+9-6');
    })

  })

  it('should check result of expression 2+9-6', () => {
    cy.wrap(btnEqual).click()
    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('5');
    })

  })
  it('should check result of expression 1+2+3+4-5-6-7-8-9', () => {
    cy.wrap(btnClr).click()

    cy.wrap(bnt1).click()
    cy.wrap(btnPlus).click()
    cy.wrap(btn2).click()
    cy.wrap(btnPlus).click()
    cy.wrap(btn3).click()
    cy.wrap(btnPlus).click()
    cy.wrap(btn4).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn5).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn6).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn7).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn8).click()
    cy.wrap(btnMinus).click()
    cy.wrap(btn9).click()
    cy.wrap(btnEqual).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('-25');
    })
  })
  it('should check result expression 10/10', () => {
    cy.wrap(btnClr).click()

    cy.wrap(bnt1).click()
    cy.wrap(btn0).click()
    cy.wrap(btnSlash).click()
    cy.wrap(bnt1).click()
    cy.wrap(btn0).click()
    cy.wrap(btnEqual).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('1');
    })
  })

  it('should check result expression 0.5*10', () => {
    cy.wrap(btnClr).click()

    cy.wrap(btn0).click()
    cy.wrap(btnDot).click()
    cy.wrap(btn5).click()
    cy.wrap(btnMultiply).click()
    cy.wrap(bnt1).click()
    cy.wrap(btn0).click()
    cy.wrap(btnEqual).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('5');
    })
  })

  it('should check result expression -0.1*99', () => {
    cy.wrap(btnClr).click()

    cy.wrap(btn0).click()
    cy.wrap(btnDot).click()
    cy.wrap(bnt1).click()
    cy.wrap(btnPlusMinus).click()
    cy.wrap(btnMultiply).click()
    cy.wrap(btn9).click()
    cy.wrap(btn9).click()
    cy.wrap(btnEqual).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('-9.9');
    })
  })

  it('should calculate 10 percent of 1,000', () => {
    cy.wrap(btnClr).click()

    cy.wrap(bnt1).click()
    cy.wrap(btn0).click()
    cy.wrap(btn0).click()
    cy.wrap(btn0).click()
    cy.wrap(btnMultiply).click()
    cy.wrap(bnt1).click()
    cy.wrap(btn0).click()
    cy.wrap(btnPercentages).click()
    cy.wrap(btnEqual).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('100');
    })
  })

  it('should check clear button', () => {
    cy.wrap(btnClr).click()

    cy.wrap(bnt1).click()
    cy.wrap(btn2).click()
    cy.wrap(btn3).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).not.to.equal('');
    })

    cy.wrap(btnClr).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('');
    })
  })

  it('should check save button', () => {
    cy.wrap(btnClr).click()

    cy.wrap(btn2).click()
    cy.wrap(btnPlus).click()
    cy.wrap(btn2).click()
    cy.wrap(btnEqual).click()

    cy.wrap(btnSave).click()

    cy.window().then((win) => {
      expect(win.localStorage.getItem('result')).to.equal('4');
    })
  })

  it('should check paste button', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('result', '4');
    })

    cy.wrap(btnClr).click()

    cy.wrap(btnPaste).click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('4');
    })
  })

  it('should check change theme, toggle theme button', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('theme', 'theme-one');
      win.document.querySelector('body').className = 'theme-one';
    })

    cy.get('body').should('have.class', 'theme-one')

    cy.wrap(btnTheme).click()

    cy.wait(600)

    cy.get('body').should('have.class', 'theme-second')

    cy.wrap(btnTheme).click()

    cy.wait(600)

    cy.get('body').should('have.class', 'theme-one')
  })

})
