import type { Config } from "tailwindcss";

/** Les couleurs, la police et les formes vivent dans `styles/base.css`. Tailwind ne sert qu'aux petits réglages de mise en page. */
const config: Config = {
    content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
    theme: { extend: {} },
    plugins: [],
};

export default config;
