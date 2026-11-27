
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState("");

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
      setHistory("");
    }
    else if (value === "DEL") {
      setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
    }
    else if (value === "=") {
      try {
        const result = Function("return " + display)();

        setHistory(display + " =");

        setDisplay(
          Number.isFinite(result)
            ? String(Number(result.toFixed(10)))
            : "Error"
        );
      } catch {
        setDisplay("Error");
      }
    }
    else if (value === ".") {
      const parts = display.split(/[+\-*/]/);
      if (!parts[parts.length - 1].includes(".")) {
        setDisplay(display + ".");
      }
    }
    else {
      if (display === "Error") {
        setDisplay(value);
      } else {
        setDisplay(display === "0" ? value : display + value);
      }
    }
  };

  const buttons = [
    "AC", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", "."
  ];

  return (
    <div className="page">
      <div className="calculator">

        <h1>React Calculator</h1>

        <div className="screen">
          <div className="history">{history}</div>
          <div className="display">{display}</div>
        </div>

        <div className="buttons">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={
                ["+", "-", "*", "/"].includes(btn)
                  ? "operator"
                  : ["AC", "DEL"].includes(btn)
                  ? "special"
                  : btn === "="
                  ? "equal"
                  : btn === "0"
                  ? "zero"
                  : ""
              }
            >
              {btn === "*" ? "×" :
               btn === "/" ? "÷" : btn}
            </button>
          ))}
        </div>

        <div className="footer">
          Designed and Developed by Shreyeshkar Sekar
        </div>

      </div>
    </div>
  );
}

export default App;
