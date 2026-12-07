import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "forest-green": "#143A2A",
        "emerald-green": "#22C55E",
        "soft-off-white": "#F8FAF8",
        "sage-gray": "#E6EFE9",
        primary: "#143A2A",
        "on-primary": "#FFFFFF",
        "primary-container": "#C2ECD4",
        "on-primary-container": "#002114",
        accent: "#22C55E",
        "on-accent": "#143A2A",
        "accent-soft": "#D0FAE2",
        "on-accent-soft": "#002114",
        surface: "#F8FAF8",
        "on-surface": "#143A2A",
        "on-surface-variant": "#414844",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#EFF4F0",
        "surface-container": "#E6EFE9",
        "surface-container-high": "#DDE4DE",
        outline: "#717973",
        "outline-variant": "#C1C8C2",
        success: "#16A34A",
        "on-success": "#272727",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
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
