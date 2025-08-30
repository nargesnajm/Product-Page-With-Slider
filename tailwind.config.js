/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
    theme: {
      extend: {
        fontFamily: {
          'sans': ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Tahoma'],
        },
        boxShadow: {
          'glow': "0 0 0 1px rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.45), inset 0 1px rgba(255,255,255,0.04)"
        },
        backgroundImage: {
          'radial-dots': 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 1px)',
          'hero-gradient': 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 40%, #f472b6 80%)'
        },
        backgroundSize: {
          'dots': '24px 24px'
        }
      },
    },
    plugins: [],
  }
  