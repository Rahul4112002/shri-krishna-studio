import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Cosmic Divine Palette
                cosmic: {
                    indigo: "#1a1a3e",
                    midnight: "#0d0d1a",
                    deep: "#12122a",
                },
                peacock: {
                    teal: "#1a5f5f",
                    dark: "#0d3d3d",
                    light: "#2a7a7a",
                },
                divine: {
                    gold: "#c9a84c",
                    "gold-soft": "#d4b85c",
                    "gold-muted": "#9a7e3a",
                },
                pearl: {
                    white: "#f5f5f0",
                    soft: "#e8e8e0",
                    muted: "#d0d0c8",
                },
            },
            fontFamily: {
                serif: ["Cinzel", "Playfair Display", "serif"],
                sans: ["Inter", "DM Sans", "sans-serif"],
            },
            animation: {
                "slow-spin": "spin 30s linear infinite",
                "pulse-soft": "pulse-soft 3s ease-in-out infinite",
                "fade-in": "fadeIn 1.2s ease-out forwards",
                "fade-in-up": "fadeInUp 1s ease-out forwards",
                "zoom-slow": "zoomSlow 20s ease-out forwards",
            },
            keyframes: {
                "pulse-soft": {
                    "0%, 100%": { opacity: "0.4" },
                    "50%": { opacity: "0.8" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                zoomSlow: {
                    "0%": { transform: "scale(1)" },
                    "100%": { transform: "scale(1.1)" },
                },
            },
            transitionDuration: {
                "800": "800ms",
                "1200": "1200ms",
                "1500": "1500ms",
            },
            transitionTimingFunction: {
                divine: "cubic-bezier(0.4, 0, 0.2, 1)",
                breath: "cubic-bezier(0.25, 0.1, 0.25, 1)",
            },
        },
    },
    plugins: [],
};

export default config;
