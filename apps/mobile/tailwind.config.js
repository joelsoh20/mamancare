/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary:   { DEFAULT: '#E8707A', light: '#F5A0A8', dark: '#C04E59' },
        secondary: { DEFAULT: '#5B9BD5', light: '#8ABDE6', dark: '#3A7AB8' },
        accent:    { DEFAULT: '#F4A261', light: '#F8C49A', dark: '#D07832' },
        teal:      { DEFAULT: '#2EC4B6', light: '#7DDDD6', dark: '#1A9E92' },
        lavender:  { DEFAULT: '#A78BCC', light: '#C4AEDE', dark: '#7C5FA8' },
        surface:   { DEFAULT: '#FFFFFF', card: '#F9F4F4', muted: '#F2EDF0' },
        text:      { primary: '#2D1F2D', secondary: '#6B5570', muted: '#A894A8' },
        border:    '#EAE0EA',
      },
      fontFamily: {
        display:  ['Playfair Display', 'serif'],
        body:     ['DM Sans', 'sans-serif'],
        mono:     ['DM Mono', 'monospace'],
      },
      borderRadius: {
        xl: '16px', '2xl': '24px', '3xl': '32px',
      },
    },
  },
  plugins: [],
};
