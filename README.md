# Basic Calculator

A simple, responsive calculator built with **React**, **Vite**, and **TailwindCSS**.  
It supports standard arithmetic operations (`+`, `-`, `×`, `÷`, `%`), keyboard input, and error handling (e.g., division by zero).

---

## Features

- Clean and modern UI with **TailwindCSS**
- Supports:
  - Addition, subtraction, multiplication, division
  - Percentage calculations
  - Decimal numbers
- Keyboard support for digits, operators, Enter/Backspace/Escape
- Scrollable input field for long expressions
- Handles edge cases like:
  - Preventing invalid operator sequences
  - Division by zero (`Error: Division by 0`)
  - Consecutive decimal points

---

## Project Structure

basic-calculator/
│── src/
│ ├── components/
│ │ ├── Page.jsx # Main calculator container
│ │ ├── CalculatorDisplay.jsx # Display component
│ │ ├── CalculatorButtons.jsx # Button grid
│ │ ├── Button.jsx # Reusable button component
│ ├── constants/
│ │ └── buttons.js # Button definitions
│ ├── utils/
│ │ ├── calculatorReducer.js # Reducer logic for state management
│ │ └── math.js # Safe math evaluation
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│── index.html
│── package.json
│── vite.config.js

---

## Installation & Setup

Clone the repo and install dependencies:

```bash
git clone https://github.com/<your-username>/basic-calculator.git
cd basic-calculator
npm install
npm run dev
```

---

## Tech Stack

- React 19
- Vite 7
- TailwindCSS 4
- JavaScript (ES Modules)

---

## Author

- Developed by Ahmed
  LinkedIn: https://www.linkedin.com/in/habeeb-ahmed-shuaib-1b96a3228/
  GitHub: https://github.com/ahmxd18
