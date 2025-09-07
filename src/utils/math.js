export function safeEval(expr) {
  if (!expr || !String(expr).trim()) return "0"

  let cleaned = String(expr)
    .replace(/[x×÷]/g, (m) => (m === "÷" ? "/" : "*"))
    .replace(/[+\-*/%]$/, "") // strip trailing operator

  try {
    // Handle division by zero
    if (/\/\s*0(\.0*)?(\D|$)/.test(cleaned) || /\/\s*0$/.test(cleaned)) {
      return "Error: Division by 0"
    }

    const result = new Function(`"use strict"; return (${cleaned})`)()

    if (typeof result !== "number") return "Error"
    if (isNaN(result)) return "NaN"
    if (!isFinite(result)) return result > 0 ? "Infinity" : "-Infinity"

    return Number.isInteger(result)
      ? String(result)
      : String(parseFloat(result.toFixed(8)))
  } catch {
    return "Error"
  }
}
