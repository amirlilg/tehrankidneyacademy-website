import tailwindcss from 'tailwindcss'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,js,svelte,ts}',
    './*.{html,js,svelte,ts}'
  ],
  theme: {
    extend: {
      colors: {
        // Tehran Kidney Academy brand colors
        'kidney-red': '#C41C1C',
        'kidney-siyah': '#112241',
        'kidney-cream': '#FBF5F1',
        'kidney-light-gray': '#E7ECF4',
        'kidney-light-red': '#F6D9D6',
        'whatsapp-green': '#25D366',
        'bleu-turquoise': '#2DB5A9'
      }
    }
  },
  plugins: []
}