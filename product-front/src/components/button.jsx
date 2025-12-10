function button(
    {
        type,
        text,
        onclick,
        disabled
    }
) {
    return (
        <button
            onClick={onclick}
            disabled={disabled}
            className={`${baseClasses} ${typeClasses[type]}`}
        >
            {text}
        </button>
    )
    
}

export default button;

//types expected: primary, secondary, danger, sucess, warning
const baseClasses = "px-6 py-2 font-medium transition-colors"
const typeClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-800",
    secondary: "bg-gray-600 text-white hover:bg-gray-800",
    danger: "bg-red-600 text-white hover:bg-red-800",
    success: "bg-green-600 text-white hover:bg-green-800",
    warning: "bg-yellow-600 text-white hover:bg-yellow-800",
}