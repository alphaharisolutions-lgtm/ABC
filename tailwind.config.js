/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Pinned sections drop secondary text when the window is not tall (small phones and laptops)
        short: { raw: '(max-height: 720px)' },
        // Hero layout with the text beside the film: desktops, and phones held sideways
        side: { raw: '(min-width: 1024px), (max-height: 480px) and (min-width: 560px)' },
        'landscape-phone': { raw: '(max-height: 480px) and (min-width: 560px)' },
      },
      spacing: { 18: '4.5rem' },
      colors: {
        blush: '#F9E9EF', // The hero's pink, used behind every page
        hospital: {
          darkest: '#070f1e',
          navy: '#0c182c',
          slate: '#11223f',
          primary: '#16283d', // Exact brand tone from the ABC logo
          lightNavy: '#1e3a5f',
          azure: '#2563eb',
          azureHover: '#1d4ed8',
          cyan: '#38bdf8',
          rose: '#e15b70',
          roseSoft: '#fdf2f4',
          subtle: '#f8fafc',
          muted: '#64748b',
          borderDark: 'rgba(255, 255, 255, 0.16)',
          cardDark: 'rgba(17, 34, 63, 0.72)',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        geist: ['"Geist"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        lilita: ['"Lilita One"', 'cursive', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
        'full': '9999px',
      },
      boxShadow: {
        'soft': '0 10px 30px -5px rgba(15, 23, 42, 0.08)',
        'elevated': '0 20px 40px -10px rgba(15, 23, 42, 0.14)',
        'darkGlow': '0 20px 45px -10px rgba(0, 0, 0, 0.5), 0 0 25px rgba(56, 189, 248, 0.15)',
      }
    },
  },
  plugins: [],
};
