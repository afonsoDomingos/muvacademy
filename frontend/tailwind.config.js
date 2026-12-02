/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'var(--color-primary)',
                    hover: 'var(--color-primary-hover)',
                    50: '#eef3fd',
                    100: '#d8e3fb',
                    200: '#b6cbf7',
                    300: '#85aaf1',
                    400: '#5c87ea',
                    500: '#3e6ae1',
                    600: '#3457b1',
                    700: '#294691',
                    800: '#243b76',
                    900: '#213361',
                    950: '#172242',
                },
                accent: {
                    DEFAULT: 'var(--color-accent)',
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                },
                surface: 'var(--color-surface)',
                'surface-dark': '#141416',
                'surface-muted': '#f4f4f4',
                background: 'var(--color-bg)',
                'background-light': '#ffffff',
                'background-dark': '#0a0a0c',
                ink: '#171a20',
                'ink-muted': '#393c41',
                themeborder: 'var(--color-border)',
                muted: 'var(--color-text-muted)',
                foreground: 'var(--color-text)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 20px rgba(16, 185, 129, 0.3)',
                'glow-lg': '0 0 40px rgba(16, 185, 129, 0.4)',
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                'premium': 'var(--shadow-premium)',
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
        },
    },
    plugins: [],
}
