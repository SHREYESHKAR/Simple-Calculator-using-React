# EXPERIMENT 4 : SIMPLE CALCULATOR USING REACT 
## NAME : SHREYESHKAR SEKAR
## REGISTRATION NUMBER : 212224220099
## Date: 25-11-2026

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

App.jsx 

```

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

```

App.css

```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #171717;
}

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #171717, #292313);
}

.calculator {
  width: 355px;
  padding: 25px;
  background: #262626;
  border-radius: 22px;
  border: 1px solid #55451c;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

h1 {
  text-align: center;
  color: #facc15;
  font-size: 24px;
  margin-bottom: 20px;
}

.screen {
  background: #171717;
  border: 1px solid #51421d;
  border-radius: 12px;
  padding: 15px;
  height: 105px;
  margin-bottom: 20px;
  text-align: right;
  overflow: hidden;
}

.history {
  color: #b8a46b;
  font-size: 16px;
  min-height: 22px;
  overflow-wrap: anywhere;
}

.display {
  color: #ffdf70;
  font-size: 32px;
  font-weight: bold;
  margin-top: 8px;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 63px;
  border: none;
  border-radius: 11px;
  background: #393939;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background: #505050;
}

.special {
  background: #b89a42;
  color: #171717;
}

.special:hover {
  background: #d4b34f;
}

.operator {
  background: #d6a91b;
  color: #171717;
}

.operator:hover {
  background: #facc15;
}

.equal {
  background: #facc15;
  color: #171717;
  font-weight: bold;
  grid-column: 4;
  grid-row: 4 / span 2;
}

.equal:hover {
  background: #ffe36e;
}

.zero {
  grid-column: span 2;
}

.footer {
  color: #b8a46b;
  font-size: 10px;
  text-align: center;
  margin-top: 20px;
}

@media (max-width: 400px) {
  .calculator {
    width: 100%;
    padding: 20px;
  }

  button {
    height: 55px;
  }
}


```

## OUTPUT


![alt text](o1.png)

![alt text](o2.png)


## RESULT
The program for developing a simple calculator in React.js is executed successfully.
