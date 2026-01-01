/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // netflix-inspired dark theme
        background: '#0a0a0a',
        foreground: '#f5f5f5',
        
        // cards and surfaces
        card: {
          DEFAULT: '#181818',
          foreground: '#f5f5f5',
        },
        
        // primary - netflix red accent
        primary: {
          DEFAULT: '#e50914',
          foreground: '#ffffff',
        },
        
        // secondary - subtle gray
        secondary: {
          DEFAULT: '#2d2d2d',
          foreground: '#a3a3a3',
        },
        
        // muted elements
        muted: {
          DEFAULT: '#262626',
          foreground: '#737373',
        },
        
        // accent for focus states
        accent: {
          DEFAULT: '#404040',
          foreground: '#fafafa',
        },
        
        // destructive
        destructive: {
          DEFAULT: '#dc2626',
          foreground: '#ffffff',
        },
        
        // borders and inputs
        border: '#333333',
        input: '#333333',
        ring: '#e50914',
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 0 20px rgba(229, 9, 20, 0.4)',
        'glow-sm': '0 0 10px rgba(229, 9, 20, 0.3)',
        'glow-white': '0 0 15px rgba(255, 255, 255, 0.2)',
      },
    },
  },
  plugins: [],
};
