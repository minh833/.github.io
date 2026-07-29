/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        os: {
          bg: '#0a0e17',
          card: '#111827',
          border: '#1f2937',
          hover: '#1e293b',
          accent: '#3b82f6',
          purple: '#8b5cf6',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
          cyan: '#06b6d4',
          slate: '#0f172a'
        }
      },
      boxShadow: {
        'os-window': '0 20px 50px -10px rgba(0, 0, 0, 0.7)',
        'os-glow': '0 0 25px -5px rgba(59, 130, 246, 0.5)',
      }
    },
  },
  plugins: [],
}
