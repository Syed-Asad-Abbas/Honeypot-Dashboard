/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                black: '#000000',
                'cyber-dark': '#050505',
                'cyber-gray': '#121212',
                'neon-green': '#00ff41',
                'neon-dim': '#008F11',
                'neon-alert': '#ff003c', // Cyberpunk red
                'neon-warning': '#fcee0a', // Cyberpunk yellow
            },
            fontFamily: {
                mono: ['"Courier Prime"', '"JetBrains Mono"', 'monospace'], // Hacker fonts
            },
            boxShadow: {
                'neon': '0 0 5px theme("colors.neon-green"), 0 0 20px theme("colors.neon-green")',
                'neon-dim': '0 0 2px theme("colors.neon-dim")',
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}
