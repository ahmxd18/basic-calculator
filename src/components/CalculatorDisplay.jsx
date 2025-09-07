const CalculatorDisplay = ({ input, lastPressed, prevResult, inputRef }) => {
  return (
    <div className="bg-gray-900 text-white font-mono p-4">
      <div className="text-sm text-right text-gray-400 min-h-[20px] ">
        {lastPressed === "=" && prevResult
          ? prevResult.slice(0, 5) === "Error"
            ? `${prevResult}`
            : `${prevResult} =`
          : ""}
      </div>
      <input
        type="text"
        disabled
        ref={inputRef}
        value={input}
        aria-label="calculator display"
        className="w-full text-right text-4xl text-white font-light overflow-x-auto "
      />
    </div>
  )
}

export default CalculatorDisplay
