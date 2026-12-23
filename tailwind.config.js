/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#000000',
          secondary: '#080808',
          elevated: '#101010',
          card: '#141414',
        },
        text: {
          primary: '#F5F5F3',
          secondary: '#A3A3A3',
          muted: '#737373',
        },
        divider: '#262626',
        ivory: '#E9E6DE',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      fontSize: {
        'hero': 'clamp(2.5rem, 5.5vw, 5.25rem)',
        'hero-sm': 'clamp(2rem, 4.5vw, 3.75rem)',
        'section': 'clamp(1.75rem, 3.5vw, 3.25rem)',
        'card-title': 'clamp(1.125rem, 1.6vw, 1.5rem)',
        'meta': ['0.6875rem', { letterSpacing: '0.16em', lineHeight: '1.4' }],
        'meta-sm': ['0.625rem', { letterSpacing: '0.2em', lineHeight: '1.4' }],
      },
      letterSpacing: {
        'architectural': '0.16em',
        'wide-arch': '0.24em',
      },
      maxWidth: {
        'content': '1600px',
        'readable': '640px',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      keyframes: {
        'bar-pulse': {
          '0%, 100%': { opacity: '0.3', transform: 'scaleY(0.6)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'bar-pulse': 'bar-pulse 1.2s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in': 'slide-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
