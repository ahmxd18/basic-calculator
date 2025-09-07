import Button from "./Button"
import { BUTTONS } from "../constants/buttons"

const CalculatorButtons = ({ dispatch }) => {
  return (
    <div className="grid grid-cols-4 gap-3 bg-gray-100 p-4">
      {BUTTONS.map((btn, i) => (
        <Button
          key={`${btn.label}-${i}`}
          label={btn.label}
          handleClick={() => {
            dispatch(btn.action)
          }}
          className={`h-16 text-xl rounded-xl shadow-md font-medium focus:outline-none hover:shadow-lg active:scale-90
            ${btn.className || ""} transition-all duration-200 `}
        />
      ))}
    </div>
  )
}

export default CalculatorButtons
