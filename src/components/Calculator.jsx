import React, { useState } from "react";
import DisplayWindow from "./DisplayWindow";
import KeysWindow from "./KeysWindow";

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [displayEXP, setDisplayEXP] = useState("");
  const [result, setResult] = useState("0");

  const sciFunc = {
    sin: "Math.sin(",
    cos: "Math.cos(",
    tan: "Math.tan(",
    ln: "Math.log(",
    log: "Math.log10(",
    π: "Math.PI",
    e: "Math.E",
    "^": "**",
    "√": "Math.sqrt("
  };

  function calcResult() {
    if (expression.length !== 0) {
      try {
        // Auto-close unbalanced parentheses
        let open = (expression.match(/\(/g) || []).length;
        let close = (expression.match(/\)/g) || []).length;
        let fixedExpr = expression + ")".repeat(open - close);

        let compute = eval(fixedExpr);
        compute = parseFloat(compute.toFixed(4));
        setResult(compute);
      } catch (error) {
        setResult("An Error Occurred!");
      }
    } else {
      setResult("An Error Occurred!");
    }
  }

  function handleButton(value) {
    if (value === "AC") {
      setExpression("");
      setDisplayEXP("");
      setResult("0");
    } else if (value === "DEL") {
      setDisplayEXP(displayEXP.slice(0, -1));
      setExpression(expression.slice(0, -1));
    } else if (sciFunc.hasOwnProperty(value)) {
      if (value === "π" || value === "e") {
        setDisplayEXP(displayEXP + value);
        setExpression(expression + sciFunc[value]);
      } else {
        setDisplayEXP(displayEXP + value + "(");
        setExpression(expression + sciFunc[value]);
      }
    } else if (value === "!") {
      const lastNum = extractLastNum(expression);
      if (lastNum != null) {
        const num = parseFloat(lastNum);
        const fact = factorial(num);
        setDisplayEXP(displayEXP + value);
        setExpression(expression.replace(lastNum, fact));
      }
    } else if (value === "=") {
      calcResult();
    } else {
      setExpression(expression + value);
      setDisplayEXP(displayEXP + value);
    }
  }

  function factorial(n) {
    if (n < 0) return "NaN";
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
  }

  function extractLastNum(exp) {
    const numbers = exp.match(/\d+(\.\d+)?/g);
    return numbers ? numbers[numbers.length - 1] : null;
  }

  return (
    <div className="calculator">
      <DisplayWindow expression={displayEXP} result={result} />
      <KeysWindow handleButton={handleButton} />
    </div>
  );
};

export default Calculator;
