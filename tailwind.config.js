/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],

  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      colors: {
        background: 'oklch(var(--background))',
        foreground: 'oklch(var(--foreground))',

        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },

        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },

        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
          soft: 'var(--primary-soft)',
          'soft-foreground': 'var(--primary-soft-foreground)',
        },

        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },

        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },

        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },

        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },

        success: {
          DEFAULT: 'var(--success)',
          foreground: 'var(--success-foreground)',
        },

        warning: {
          DEFAULT: 'var(--warning)',
          foreground: 'var(--warning-foreground)',
        },

        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',

        task: 'var(--task)',
        bill: 'var(--bill)',
        maintenance: 'var(--maintenance)',

        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          primary: 'var(--sidebar-primary)',
          'primary-foreground': 'var(--sidebar-primary-foreground)',
          accent: 'var(--sidebar-accent)',
          'accent-foreground': 'var(--sidebar-accent-foreground)',
          border: 'var(--sidebar-border)',
          ring: 'var(--sidebar-ring)',
        },
      },

      borderRadius: {
        sm: 'calc(var(--radius) - 6px)',
        md: 'calc(var(--radius) - 3px)',
        lg: 'var(--radius)',
        xl: 'calc(var(--radius) + 5px)',
        '2xl': 'calc(var(--radius) + 10px)',
        '3xl': 'calc(var(--radius) + 16px)',
        '4xl': 'calc(var(--radius) + 24px)',
      },

      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },

      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
      },

      keyframes: {
        'morada-pop': {
          '0%': {
            transform: 'scale(0.85)',
            opacity: '0.5',
          },
          '60%': {
            transform: 'scale(1.08)',
          },
          '100%': {
            transform: 'scale(1)',
            opacity: '1',
          },
        },

        'morada-rise': {
          from: {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        'morada-shuffle': {
          '0%': {
            transform: 'translateX(0) rotate(0deg)',
          },
          '30%': {
            transform: 'translateX(-8px) rotate(-1.5deg)',
          },
          '70%': {
            transform: 'translateX(8px) rotate(1.5deg)',
          },
          '100%': {
            transform: 'translateX(0) rotate(0deg)',
          },
        },
      },

      animation: {
        pop: 'morada-pop 260ms cubic-bezier(0.2, 0.9, 0.3, 1.2)',
        rise: 'morada-rise 320ms cubic-bezier(0.2, 0.8, 0.3, 1) both',
        shuffle: 'morada-shuffle 420ms ease-in-out',
      },
    },
  },

  plugins: [],
};
