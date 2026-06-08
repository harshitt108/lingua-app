/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './hooks/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6C4EF5',
          'deep-purple': '#5B3BF6',
          blue: '#4D88FF',
          green: '#21C168',
        },
        success: '#21C168',
        warning: '#FFCB00',
        streak: '#FF8A00',
        error: '#FF4D4F',
        info: '#4D88FF',
        neutral: {
          primary: '#001132',
          secondary: '#6B7280',
          border: '#E5E7EB',
          surface: '#F6F7FB',
          background: '#FFFFFF',
        },
      },
      fontFamily: {
        poppins: ['Poppins-Regular'],
        'poppins-medium': ['Poppins-Medium'],
        'poppins-semibold': ['Poppins-SemiBold'],
        'poppins-bold': ['Poppins-Bold'],
      },
      fontSize: {
        h1: ['32px', { lineHeight: '38px' }],
        h2: ['24px', { lineHeight: '31px' }],
        h3: ['20px', { lineHeight: '26px' }],
        h4: ['16px', { lineHeight: '22px' }],
        'body-lg': ['16px', { lineHeight: '26px' }],
        'body-md': ['14px', { lineHeight: '22px' }],
        'body-sm': ['13px', { lineHeight: '21px' }],
        caption: ['11px', { lineHeight: '15px' }],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      spacing: {
        18: '72px',
        22: '88px',
      },
    },
  },
  plugins: [],
};
