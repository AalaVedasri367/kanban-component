module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { 500: '#0ea5e9' },
        neutral: { 50:'#fafafa',100:'#f4f4f5',200:'#e4e4e7',300:'#d4d4d8',700:'#3f3f46',900:'#18181b' }
      }
    }
  },
  plugins: [],
}
