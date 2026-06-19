import type { Config } from "tailwindcss";

/**
 * Rouse design system — "holistic morning ritual" (luvly-style).
 * Palette: pine green (primary) + warm coral (accent) on a soft cream canvas.
 * Headlines in Taviraj (serif) + body in Open Sans, matching luvly.care.
 *
 * Token note: `sage` is the primary brand GREEN (CTAs, progress, selections);
 * `blush` is the warm CORAL accent (eyebrows, urgency, decorative pops).
 * Tweak the tokens here to restyle the whole site at once.
 */
const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBF8F3", // luvly canvas
          100: "#F4EEE3",
          200: "#EAE0CF",
        },
        // Warm CORAL accent (luvly's "✨" eyebrow / urgency tone).
        blush: {
          50: "#FDF2EC",
          100: "#FBE0D2",
          200: "#F7C7AE",
          300: "#F4A98A",
          400: "#EF9069",
          500: "#EC805E", // luvly coral
          600: "#D2693F",
          700: "#B0552F", // deep coral — AA text on cream
        },
        // Primary brand GREEN (luvly's CTAs, banners, progress).
        sage: {
          50: "#EEF3F0",
          100: "#DBE7E0",
          200: "#BBD0C5",
          300: "#93B4A4",
          400: "#769C89",
          500: "#628F7B", // luvly green (fills/accents)
          600: "#52786A", // CTA base — AA white text
          700: "#3F5C51", // hover
        },
        gold: {
          300: "#F4CE7A",
          400: "#E9B651", // review stars
          500: "#CE9A38",
        },
        ink: {
          DEFAULT: "#17202A", // luvly charcoal
          soft: "#5B6470",
          faint: "#9AA2AC",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(34, 52, 46, 0.16)",
        card: "0 6px 24px -10px rgba(34, 52, 46, 0.14)",
        glow: "0 0 0 4px rgba(98, 143, 123, 0.16)",
      },
      maxWidth: {
        prose: "42rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
        "slide-in": "slide-in 0.35s ease-out both",
        "scale-in": "scale-in 0.3s ease-out both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
