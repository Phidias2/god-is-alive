export default function Button({ children, variant = "default", className = "", ...props }) {
    const base =
      "inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors";
    const variants = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
      outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
    };
    return (
      <button className={`${base} ${variants[variant]} ${className}`} {...props}>
        {children}
      </button>
    );
  }