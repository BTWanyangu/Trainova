export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#020817', panel: '#091126', borderSoft: 'rgba(81, 95, 135, 0.28)', accent: '#16e0a0'
      },
      boxShadow: { glow: '0 0 0 1px rgba(34,197,94,0.14), 0 12px 32px rgba(2,8,23,0.45)' }
    }
  },
  plugins: []
}
