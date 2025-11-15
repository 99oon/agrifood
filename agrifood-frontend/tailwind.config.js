/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "Inter", "sans-serif"],
        arabic: ["Cairo", "Amiri", "Tahoma", "sans-serif"],
      },
      colors: {
        greenDeep: "#163925",
        greenMid: "#395942",
        greenSoft: "#6A8A70",
        cream: "#F6F4EE",
        mutedGray: "#8A9088",
      },
      borderRadius: {
        lg: "18px",
        md: "12px",
      },
      boxShadow: {
        elev: "0 8px 30px rgba(0,0,0,0.18)",
      },
      maxWidth: {
        container: "1200px",
      },
      backgroundImage: {
        'radial-vignette': 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.4) 70%)',
        'gradient-primary': 'linear-gradient(135deg, #395942 0%, #163925 100%)',
        'gradient-dark': 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
