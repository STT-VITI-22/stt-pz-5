describe('e2e test for calculator app', () => {
  let bnt1, btn2, btn3, btn4, btn5, btn6, btn7, btn8, btn9, btn0;
  let btnPlus, btnMinus, btnEqual, dashboard;

  // press(1, 'plus', 2) clicks btn-1, btn-plus, btn-2
  const press = (...names) => {
    names.forEach((name) => cy.get(`[data-test="btn-${name}"]`).click())
    return cy.get('[data-test="dashboard"]')
  }

  const checkDashboard = (value) => {
    cy.get('[data-test="dashboard"]').should('have.value', value)
  }

  before(() => {
    cy.visit('http://localhost:3000/');
    cy.get('[data-test="btn-1"]').then(($el) => {
      bnt1 = $el
    });
    btn2 = cy.get('[data-test="btn-2"]').then(($el) => {
      btn2 = $el
    });
    cy.get('[data-test="btn-6"]').then(($el) => {
      btn6 = $el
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
    cy.get('[data-test="dashboard"]').then(($el) => {
      dashboard = $el
    });
    cy.get('[data-test="btn-equal"]').then(($el) => {
      btnEqual = $el
    });
  });

  it('should check expression 2+9-6', () => {
    btn2.click()
    btnPlus.click()
    btn9.click()
    btnMinus.click()
    btn6.click()

    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('2+9-6');
    })

  })

  it('should check result of expression 2+9-6', () => {
    btnEqual.click()
    cy.wrap(dashboard).invoke('val').then(val => {
      expect(val).to.equal('5');
    })

  })
  it('should check result of expression 1+2+3+4-5-6-7-8-9', () => {
    press('clr', 1, 'plus', 2, 'plus', 3, 'plus', 4, 'minus', 5, 'minus', 6, 'minus', 7, 'minus', 8, 'minus', 9)
    checkDashboard('1+2+3+4-5-6-7-8-9')
    press('equal')
    checkDashboard('-25')
  })
  it('should check result expression 10/10', () => {
    press('clr', 1, 0, 'slash', 1, 0, 'equal')
    checkDashboard('1')
  })

  it('should check result expression 0.5*10', () => {
    press('clr', 0, 'dot', 5, 'multiply', 1, 0, 'equal')
    checkDashboard('5')
  })

  it('should check result expression -0.1*99', () => {
    press('clr', 0, 'dot', 1, 'plus-minus', 'multiply', 9, 9)
    checkDashboard('-0.1*99')
    press('equal')
    checkDashboard('-9.9')
  })

  it('should calculate 10 percent of 1,000', () => {
    press('clr', 1, 0, 0, 0, 'multiply', 1, 0, 'percentages', 'equal')
    checkDashboard('100')
  })

  it('should check clear button', () => {
    press('clr', 1, 2, 3)
    checkDashboard('123')
    press('clr')
    checkDashboard('')
  })

  it('should check save button', () => {
    press('clr', 1, 2, 3, 'save').then(() => {
      expect(localStorage.getItem('result')).to.equal('123')
    })
  })

  it('should check paste button', () => {
    // Cypress clears localStorage between tests, so save the value again
    press('clr', 4, 5, 6, 'save', 'clr')
    checkDashboard('')
    press('paste')
    checkDashboard('456')
  })

  it('should check change theme, toggle theme button', () => {
    // reload the page so that the app sets the default theme in localStorage
    cy.reload()
    cy.get('body').should('have.class', 'theme-one')
    press('theme')
    cy.get('body').should('have.class', 'theme-second')
    press('theme')
    cy.get('body').should('have.class', 'theme-one')
  })

})
