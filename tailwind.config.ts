import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F5F0",
        charcoal: "#16211A",
        olive: "#2E4A36",
        "stone-border": "#D8D6CE",
        "forest-green": "#16211A",
        primary: "#16211A",
        "on-primary": "#FFFFFF",
        "primary-container": "#2E4A36",
        "on-primary-container": "#FFFFFF",
        accent: "#2E4A36",
        "on-accent": "#FFFFFF",
        "accent-soft": "#E4E8E3",
        "on-accent-soft": "#16211A",
        surface: "#F6F5F0",
        "on-surface": "#16211A",
        "on-surface-variant": "#4A5550",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#EFEEE9",
        "surface-container": "#E7E5DD",
        "surface-container-high": "#DFDCD3",
        outline: "#A3A096",
        "outline-variant": "#D8D6CE",
        success: "#2E4A36",
        "on-success": "#FFFFFF",
        error: "#993333",
        "on-error": "#FFFFFF",
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "sans-serif"],
        headline: ["var(--font-jakarta)", "sans-serif"],
        title: ["var(--font-jakarta)", "sans-serif"],
        body: ["var(--font-instrument)", "sans-serif"],
        label: ["var(--font-instrument)", "sans-serif"],
        mono: ["var(--font-spline-mono)", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "52px",
          { lineHeight: "60px", letterSpacing: "-1.2px", fontWeight: "800" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.6px", fontWeight: "800" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "26px",
          { lineHeight: "32px", letterSpacing: "-0.3px", fontWeight: "700" },
        ],
        "headline-md": [
          "24px",
          { lineHeight: "30px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "28px", letterSpacing: "-0.15px", fontWeight: "700" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "mono-md": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.2px", fontWeight: "500" },
        ],
        "mono-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.3px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "280ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [forms],
};

export default config;
