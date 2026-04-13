    let current = '';
    let previous = '';
    let operator = '';

    function appendNumber(num) {
      if (current === '0') current = num;
      else current += num;
      updateDisplay();
    }

    function setOperation(op) {
      if (current === '') return;
      if (previous !== '') calculateResult();
      operator = op;
      previous = current;
      current = '';
    } 

    function calculateResult() {
      if (previous === '' || current === '' || operator === '') return;
      let result;
      let prev = parseFloat(previous);
      let curr = parseFloat(current);

      switch(operator) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/': result = curr !== 0 ? prev / curr : 'Error'; break;
      }

      current = result.toString();
      operator = '';
      previous = '';
      updateDisplay();
    }

    function clearDisplay() {
      current = '';
      previous = '';
      operator = '';
      updateDisplay();
    }

    function updateDisplay() {
      document.getElementById('display').innerText = current || '0';
    }
