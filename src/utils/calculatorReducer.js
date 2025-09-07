import { safeEval } from "../utils/math"

export const initialState = {
  input: "0",
  lastPressed: "",
  prevResult: "",
}

export function calculatorReducer(state, action) {
  switch (action.type) {
    case "ALL_CLEAR":
      return { ...initialState }

    case "CLEAR":
      const next = state.input.slice(0, -1)
      return {
        ...state,
        input: next.length ? next : "0",
        lastPressed: "CLEAR",
      }

    case "NUMBER": {
      const num = action.value
      let { input, lastPressed } = state

      if (lastPressed === "=") {
        return { ...state, input: num, lastPressed: num }
      }

      // Replace "0" if it's the only digit
      if (input === "0") {
        return { ...state, input: num, lastPressed: num }
      }

      // Prevent leading zeros in the current token
      const tokens = input.split(/([+\-x÷])/)
      const lastToken = tokens[tokens.length - 1]

      if (lastToken === "0") {
        tokens[tokens.length - 1] = num
        return { ...state, input: tokens.join(""), lastPressed: num }
      }
      return { ...state, input: input + num, lastPressed: num }
    }

    case "DECIMAL": {
      const { input } = state
      const tokens = state.input.split(/([+\-x÷])/)
      const lastToken = tokens[tokens.length - 1]
      if (lastToken === "") {
        return { ...state, input: input + "0.", lastPressed: "." }
      }

      if (!lastToken.includes(".")) {
        return { ...state, input: state.input + ".", lastPressed: "." }
      }

      return state
    }

    case "OPERATOR": {
      const { input } = state
      const op = action.value

      if (input === "" || input === "-") return state

      if (op === "-") {
        if (input === "0") {
          return {
            ...state,
            input: op,
            lastPressed: op,
          }
        }

        // multiplying or dividing by negative numbers
        if (/[\x÷]$/.test(input)) {
          return {
            ...state,
            input: input + op,
            lastPressed: op,
          }
        }
      }

      // handle to override negative sign
      if (/(x|÷).$/.test(input) && input.slice(-1) === "-" && op !== "-") {
        return { ...state, input: input.slice(0, -2) + op, lastPressed: op }
      }

      // handling operator or decimal just after decimal
      if (input.slice(-1) === "." || /[\+\-\x÷]$/.test(input)) {
        return {
          ...state,
          input: input.slice(0, -1) + op,
          lastPressed: op,
        }
      }

      return { ...state, input: input + op, lastPressed: op }
    }

    case "PERCENT":
      if (state.input === "-") return state
      try {
        const value = safeEval(state.input)
        return {
          ...state,
          input: String(value / 100),
          lastPressed: "%",
        }
      } catch {
        return state
      }

    case "EQUALS":
      if (
        /[\+\-\x÷]$/.test(state.input) ||
        state.lastPressed === "=" ||
        !/[\+\-\x÷]/.test(state.input)
      )
        return state
      try {
        const result = safeEval(state.input)
        if (String(result).slice(0, 5) === "Error") {
          return {
            ...state,
            input: "0",
            lastPressed: "=",
            prevResult: String(result),
          }
        }
        return {
          input: String(result),
          lastPressed: "=",
          prevResult: state.input,
        }
      } catch {
        return {
          ...state,
          input: "0",
          lastPressed: "=",
          prevResult: "",
        }
      }

    default:
      return state
  }
}
