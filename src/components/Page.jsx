import { useEffect, useReducer, useRef } from "react"
import { calculatorReducer, initialState } from "../utils/calculatorReducer"
import CalculatorDisplay from "./CalculatorDisplay"
import CalculatorButtons from "./CalculatorButtons"

const Page = () => {
  const [state, dispatch] = useReducer(calculatorReducer, initialState)
  const inputRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      const isDigit = /^[0-9]$/.test(e.key)
      const handledKeys = new Set([
        "+",
        "-",
        "*",
        "/",
        ".",
        "%",
        "=",
        "Enter",
        "NumpadEnter",
        "NumpadDecimal",
        "Backspace",
        "Escape",
      ])

      if (isDigit || handledKeys.has(e.key) || handledKeys.has(e.code))
        e.preventDefault()

      if (isDigit) {
        dispatch({ type: "NUMBER", value: e.key })
      } else if (["+", "-", "*", "/"].includes(e.key)) {
        const map = { "*": "x", "/": "÷" }
        dispatch({ type: "OPERATOR", value: map[e.key] || e.key })
      } else if (e.key === "." || e.code === "NumpadDecimal") {
        dispatch({ type: "DECIMAL" })
      } else if (e.key === "%") {
        dispatch({ type: "PERCENT" })
      } else if (
        e.key === "Enter" ||
        e.key === "=" ||
        e.code === "NumpadEnter"
      ) {
        dispatch({ type: "EQUALS" })
      } else if (e.key === "Backspace") {
        dispatch({ type: "CLEAR" })
      } else if (e.key === "Escape") {
        dispatch({ type: "ALL_CLEAR" })
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (inputRef.current)
      inputRef.current.scrollLeft = inputRef.current.scrollWidth
  }, [state.input])

  return (
    <div className="min-h-screen bg-gradient-to-t from-gray-100 to-gray-200 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 ">
        <CalculatorDisplay
          input={state.input}
          prevResult={state.prevResult}
          lastPressed={state.lastPressed}
          inputRef={inputRef}
        />
        <CalculatorButtons dispatch={dispatch} />
      </div>
    </div>
  )
}

export default Page
