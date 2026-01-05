const actions = ['+', '-', '*', '/', '.', '%'];
const dashboard = document.getElementById("dashboard");

// ---------------------------
//       PRINT DIGIT
// ---------------------------
function printDigit(val) {
  let exp = dashboard.value;

  // Якщо в полі "Error" або "Infinity" - очистити і почати заново
  if (exp === "Error" || exp === "Infinity") {
    dashboard.value = val;
    return;
  }

  // Якщо порожньо
  if (!exp) {
    dashboard.value = val;
    return;
  }

  // Лідерні нулі: "0" + "0" → "0", "0" + "5" → "5"
  // Перевіряємо чи останнє число в виразі це "0" після оператора або на початку
  if (/(\D|^)0$/.test(exp)) {
    if (val !== "0") {
      dashboard.value = exp.slice(0, -1) + val;
    }
    return;
  }

  dashboard.value += val;
}


// ---------------------------
//       PRINT ACTION
// ---------------------------
function printAction(val) {
  let exp = dashboard.value;

  // -------------------------
  //         +/-
  // -------------------------
  if (val === '+/-') {
    handlePlusMinus();
    return;
  }

  // -------------------------
  //         КРАПКА
  // -------------------------
  if (val === ".") {
    handleDot();
    return;
  }

  // -------------------------
  //         ВІДСОТОК
  // -------------------------
  if (val === "%") {
    handlePercent();
    return;
  }

  // -------------------------
  //     ОПЕРАТОРИ + - * /
  // -------------------------
  if (['+', '-', '*', '/'].includes(val)) {
    handleOperator(val);
    return;
  }
}


// ---------------------------
//     HANDLE +/-
// ---------------------------
function handlePlusMinus() {
  let exp = dashboard.value;

  // Якщо Error або Infinity - ігнорувати
  if (exp === "Error" || exp === "Infinity") {
    return;
  }

  // Якщо порожньо - додати мінус
  if (!exp) {
    dashboard.value = "-";
    return;
  }

  // Якщо тільки "-" - очистити
  if (exp === "-") {
    dashboard.value = "";
    return;
  }

  // Якщо починається з мінуса - прибрати мінус
  if (exp[0] === '-') {
    dashboard.value = exp.slice(1);
  } else {
    // Інакше - додати мінус на початок
    dashboard.value = "-" + exp;
  }
}


// ---------------------------
//     HANDLE OPERATOR
// ---------------------------
function handleOperator(op) {
  let exp = dashboard.value;

  // Якщо Error або Infinity - почати заново з 0+op
  if (exp === "Error" || exp === "Infinity") {
    dashboard.value = "0" + op;
    return;
  }

  // якщо поле порожнє → додаємо 0+
  if (!exp) {
    dashboard.value = "0" + op;
    return;
  }

  // якщо останній символ — оператор → замінити
  if (/[\+\-\*\/]$/.test(exp)) {
    dashboard.value = exp.slice(0, -1) + op;
    return;
  }

  dashboard.value += op;
}


// ---------------------------
//         HANDLE DOT
// ---------------------------
function handleDot() {
  let exp = dashboard.value;

  // Якщо Error або Infinity - почати з "0."
  if (exp === "Error" || exp === "Infinity") {
    dashboard.value = "0.";
    return;
  }

  // Якщо порожнє — робимо "0."
  if (!exp) {
    dashboard.value = "0.";
    return;
  }

  // Якщо після оператора — "0."
  if (/[\+\-\*\/]$/.test(exp)) {
    dashboard.value += "0.";
    return;
  }

  // Заборона двох крапок у одному числі
  const lastNum = exp.split(/[\+\-\*\/]/).pop();
  if (lastNum.includes(".")) return;

  dashboard.value += ".";
}


// ---------------------------
//        HANDLE PERCENT
// ---------------------------
function handlePercent() {
  let exp = dashboard.value;
  
  // Ігнорувати для Error або Infinity
  if (!exp || exp === "Error" || exp === "Infinity") return;

  // Шукаємо останнє число (включаючи від'ємні та десяткові)
  const match = exp.match(/(-?\d+(\.\d+)?)(?!.*\d)/);
  if (!match) return;

  const number = parseFloat(match[0]);
  const converted = (number / 100).toString();

  dashboard.value = exp.slice(0, match.index) + converted;
}


// ---------------------------
//        SOLVE
// ---------------------------
function solve() {
  let expression = dashboard.value;
  
  // Якщо вже Error або порожньо - нічого не робити
  if (!expression || expression === "Error") {
    return;
  }

  try {
    const result = math.evaluate(expression);
    dashboard.value = result.toString();
  } catch {
    dashboard.value = "Error";
  }
}


// ---------------------------
//          CLEAR
// ---------------------------
function clr() {
  dashboard.value = '';
}


// ---------------------------
//         THEMES
// ---------------------------
function setTheme(themeName) {
  localStorage.setItem('theme', themeName);
  document.querySelector('body').className = themeName;
}

function toggleTheme() {
  let theme = localStorage.getItem('theme');

  if (theme === 'theme-second') {
    theme = 'theme-one'
  } else {
    theme = 'theme-second'
  }

  setTimeout(() => {
    setTheme(theme);
  }, 500)
}


// ---------------------------
//    SAVE / PASTE MEMORY
// ---------------------------
function save() {
  const value = dashboard.value;
  // Не зберігати Error
  if (value && value !== "Error") {
    localStorage.setItem('result', value);
  }
}

function paste() {
  const stored = localStorage.getItem('result');
  if (stored) {
    // Просто додаємо збережене значення до поточного
    const current = dashboard.value;
    
    // Якщо поле порожнє або містить Error/Infinity - замінити
    if (!current || current === "Error" || current === "Infinity") {
      dashboard.value = stored;
    } else {
      // Інакше додати до кінця
      dashboard.value = current + stored;
    }
  }
}
function sqrt() {
  const dashboard = document.getElementById('dashboard');

  if (!dashboard.value) return;

  try {
    const value = math.evaluate(dashboard.value);

    if (typeof value !== 'number') return;

    if (value < 0) {
      alert('Неможливо взяти корінь з відʼємного числа');
      return;
    }

    dashboard.value = Math.sqrt(value).toString();
  } catch (e) {
    alert('Помилка у виразі');
  }
}



// ---------------------------
//    ІНІЦІАЛІЗАЦІЯ
// ---------------------------
(function init() {
  setTheme(localStorage.getItem('theme') || 'theme-one');
})();