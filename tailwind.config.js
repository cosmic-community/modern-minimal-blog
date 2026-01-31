/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-foreground': 'rgb(var(--muted-foreground) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-foreground': 'rgb(var(--accent-foreground) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '75ch',
            color: 'rgb(var(--foreground))',
            a: {
              color: 'rgb(var(--accent))',
              '&:hover': {
                color: 'rgb(var(--accent-foreground))',
              },
            },
            h1: {
              color: 'rgb(var(--foreground))',
            },
            h2: {
              color: 'rgb(var(--foreground))',
            },
            h3: {
              color: 'rgb(var(--foreground))',
            },
            h4: {
              color: 'rgb(var(--foreground))',
            },
            strong: {
              color: 'rgb(var(--foreground))',
            },
            code: {
              color: 'rgb(var(--foreground))',
              backgroundColor: 'rgb(var(--muted))',
              padding: '0.25rem 0.5rem',
              borderRadius: '0.25rem',
              fontWeight: '400',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              backgroundColor: 'rgb(var(--muted))',
              code: {
                backgroundColor: 'transparent',
                padding: '0',
              },
            },
            blockquote: {
              borderLeftColor: 'rgb(var(--border))',
              color: 'rgb(var(--muted-foreground))',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}