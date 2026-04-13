/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // NeuronX Brand Colors
                'nx-dark': '#0B1C3D',
                'nx-darker': '#071226',
                'nx-blue': '#00D4FF',
                'nx-blue-mid': '#3B82F6',
                'nx-accent': '#1DA1F2',
                'nx-white': '#FFFFFF',
                primary: '#3B82F6',
                'primary-dark': '#1e3a8a',
                'background-light': '#ffffff',
                'background-dark': '#0B1C3D',
                'text-main': '#111827',
                'text-muted': '#4B5563',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
            },
            backgroundImage: {
                'grid-pattern': 'radial-gradient(#e5e7eb 1px, transparent 1px)',
                'nx-gradient': 'linear-gradient(135deg, #00D4FF 0%, #3B82F6 100%)',
                'nx-gradient-dark': 'linear-gradient(135deg, #0B1C3D 0%, #071226 100%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'marquee': 'marquee 30s linear infinite',
                'spin-slow': 'spin 20s linear infinite',
                'fade-up': 'fadeUp 0.7s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            boxShadow: {
                'nx-glow': '0 0 40px rgba(0, 212, 255, 0.15)',
                'nx-glow-blue': '0 0 40px rgba(59, 130, 246, 0.25)',
                'nx-card': '0 4px 40px rgba(0, 0, 0, 0.4)',
            },
        },
    },
    plugins: [],
}
