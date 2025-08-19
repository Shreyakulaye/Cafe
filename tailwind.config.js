module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Coffee Brown
        primary: {
          DEFAULT: "#8B4513", // coffee-brown
          50: "#F5F1ED", // coffee-brown-50
          100: "#E8DDD1", // coffee-brown-100
          200: "#D1BBA3", // coffee-brown-200
          300: "#BA9975", // coffee-brown-300
          400: "#A37747", // coffee-brown-400
          500: "#8B4513", // coffee-brown-500
          600: "#6F370F", // coffee-brown-600
          700: "#53290B", // coffee-brown-700
          800: "#371B07", // coffee-brown-800
          900: "#1B0D04", // coffee-brown-900
        },
        // Secondary Colors - Warm Gold
        secondary: {
          DEFAULT: "#D4A574", // warm-gold
          50: "#FBF8F3", // warm-gold-50
          100: "#F6F0E7", // warm-gold-100
          200: "#EDE1CF", // warm-gold-200
          300: "#E4D2B7", // warm-gold-300
          400: "#DBC39F", // warm-gold-400
          500: "#D4A574", // warm-gold-500
          600: "#AA845D", // warm-gold-600
          700: "#7F6346", // warm-gold-700
          800: "#55422F", // warm-gold-800
          900: "#2A2117", // warm-gold-900
        },
        // Accent Colors - Forest Green
        accent: {
          DEFAULT: "#228B22", // forest-green
          50: "#F0F8F0", // forest-green-50
          100: "#E1F1E1", // forest-green-100
          200: "#C3E3C3", // forest-green-200
          300: "#A5D5A5", // forest-green-300
          400: "#87C787", // forest-green-400
          500: "#228B22", // forest-green-500
          600: "#1B6F1B", // forest-green-600
          700: "#145314", // forest-green-700
          800: "#0D370D", // forest-green-800
          900: "#061B06", // forest-green-900
        },
        // Background Colors
        background: "#FEFEFE", // pure-white
        surface: {
          DEFAULT: "#F8F6F3", // warm-white
          50: "#FDFCFB", // warm-white-50
          100: "#F8F6F3", // warm-white-100
          200: "#F1EDEA", // warm-white-200
          300: "#EAE4E1", // warm-white-300
        },
        // Text Colors
        text: {
          primary: "#2C1810", // dark-coffee
          secondary: "#6B4E3D", // medium-coffee
          tertiary: "#8B6F5E", // light-coffee
        },
        // Status Colors
        success: {
          DEFAULT: "#32CD32", // lime-green
          50: "#F0FDF0", // lime-green-50
          100: "#DCFCE7", // lime-green-100
          500: "#32CD32", // lime-green-500
        },
        warning: {
          DEFAULT: "#FF8C00", // dark-orange
          50: "#FFF7ED", // dark-orange-50
          100: "#FFEDD5", // dark-orange-100
          500: "#FF8C00", // dark-orange-500
        },
        error: {
          DEFAULT: "#CD5C5C", // indian-red
          50: "#FEF2F2", // indian-red-50
          100: "#FEE2E2", // indian-red-100
          500: "#CD5C5C", // indian-red-500
        },
        // Border Colors
        border: {
          DEFAULT: "#E5D5C8", // warm-gray
          light: "#F0E6D9", // warm-gray-light
        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
        'dancing-script': ['Dancing Script', 'cursive'],
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        accent: ['Dancing Script', 'cursive'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'warm': '0 4px 12px rgba(139, 69, 19, 0.1)',
        'warm-lg': '0 8px 24px rgba(139, 69, 19, 0.12)',
        'warm-xl': '0 12px 32px rgba(139, 69, 19, 0.15)',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}