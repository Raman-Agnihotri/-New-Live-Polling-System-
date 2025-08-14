/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        figma: {
          // Background colors from Figma
          bgPrimary: '#F5F5F5',
          bgSecondary: '#FFFFFF',
          bgDark: '#1A1A1A',
          
          // Text colors from Figma
          textPrimary: '#1A1A1A',
          textSecondary: '#666666',
          textLight: '#999999',
          textWhite: '#FFFFFF',
          
          // Button colors from Figma
          buttonPrimary: '#7765DA',
          buttonSecondary: '#5767D0',
          buttonHover: '#4F0DCE',
          
          // Border colors from Figma
          borderLight: '#E5E5E5',
          borderMedium: '#CCCCCC',
          
          // Status colors
          success: '#4CAF50',
          error: '#F44336',
          warning: '#FF9800',
          
          // Chart colors
          chart1: '#7765DA',
          chart2: '#5767D0',
          chart3: '#4CAF50',
          chart4: '#FF9800',
          chart5: '#F44336',
          chart6: '#9C27B0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['12px', '16px'],
        'sm': ['14px', '20px'],
        'base': ['16px', '24px'],
        'lg': ['18px', '28px'],
        'xl': ['20px', '28px'],
        '2xl': ['24px', '32px'],
        '3xl': ['30px', '36px'],
        '4xl': ['36px', '40px'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}

