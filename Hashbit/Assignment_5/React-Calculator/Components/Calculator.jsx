import React, { useState } from 'react';

function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleOperation = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("Please enter valid numbers.");
      return;
    }

    switch (op) {
      case '+':
        setResult(a + b);
        break;
      case '-':
        setResult(a - b);
        break;
      case '*':
        setResult(a * b);
        break;
      case '/':
        if (b === 0) {
          setResult("Cannot divide by zero.");
        } else {
          setResult(a / b);
        }
        break;
      default:
        setResult("Unknown operation");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>React Calculator</h2>
      <input
        type="number"
        placeholder="First Number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        placeholder="Second Number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div style={{ margin: "20px 0" }}>
        <button onClick={() => handleOperation('+')}>Add</button>
        <button onClick={() => handleOperation('-')}>Subtract</button>
        <button onClick={() => handleOperation('*')}>Multiply</button>
        <button onClick={() => handleOperation('/')}>Divide</button>
      </div>

      <div style={{ fontWeight: 'bold' }}>
        Result: {result}
      </div>
    </div>
  );
}

export default Calculator;
