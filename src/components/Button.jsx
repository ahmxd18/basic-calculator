const Button = ({ label, handleClick, className = "" }) => {
  return (
    <button
      onClick={handleClick}
      className={`flex items-center justify-center ${className}`}
    >
      {label}
    </button>
  )
}

export default Button
