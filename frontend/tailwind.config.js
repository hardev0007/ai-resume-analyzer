/**
 * Tailwind CSS Configuration
 * 
 * Tailwind is a utility-first CSS framework that helps us build
 * modern, responsive UIs quickly with predefined classes.
 * 
 * Example: <div className="bg-blue-500 text-white p-4 rounded-lg">
 */

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        success: "#10B981",
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
