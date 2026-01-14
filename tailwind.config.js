/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
      './pages/**/*.{ts,tsx}',
      './components/**/*.{ts,tsx}',
      './app/**/*.{ts,tsx}',
      './src/**/*.{ts,tsx}',
    ],
    prefix: "",
    theme: {
      container: {
        center: true,
        padding: "2rem",
        screens: {
          "2xl": "1400px",
        },
      },
      extend: {
        colors: {
          border: "var(--color-border)", /* soft nude */
          input: "var(--color-input)", /* soft nude */
          ring: "var(--color-ring)", /* muted brown */
          background: "var(--color-background)", /* off-white cream */
          foreground: "var(--color-foreground)", /* warm charcoal */
          primary: {
            DEFAULT: "var(--color-primary)", /* muted brown */
            foreground: "var(--color-primary-foreground)", /* white */
          },
          secondary: {
            DEFAULT: "var(--color-secondary)", /* soft nude */
            foreground: "var(--color-secondary-foreground)", /* warm charcoal */
          },
          destructive: {
            DEFAULT: "var(--color-destructive)", /* warm terracotta */
            foreground: "var(--color-destructive-foreground)", /* white */
          },
          muted: {
            DEFAULT: "var(--color-muted)", /* soft nude */
            foreground: "var(--color-muted-foreground)", /* medium gray */
          },
          accent: {
            DEFAULT: "var(--color-accent)", /* sage green */
            foreground: "var(--color-accent-foreground)", /* white */
          },
          popover: {
            DEFAULT: "var(--color-popover)", /* white */
            foreground: "var(--color-popover-foreground)", /* warm charcoal */
          },
          card: {
            DEFAULT: "var(--color-card)", /* warm beige */
            foreground: "var(--color-card-foreground)", /* warm charcoal */
          },
          success: {
            DEFAULT: "var(--color-success)", /* light sage */
            foreground: "var(--color-success-foreground)", /* white */
          },
          warning: {
            DEFAULT: "var(--color-warning)", /* warm sand */
            foreground: "var(--color-warning-foreground)", /* warm charcoal */
          },
          error: {
            DEFAULT: "var(--color-error)", /* warm terracotta */
            foreground: "var(--color-error-foreground)", /* white */
          },
          info: {
            DEFAULT: "var(--color-info)", /* sage green */
            foreground: "var(--color-info-foreground)", /* white */
          },
        },
        fontFamily: {
          headline: ['var(--font-headline)', 'serif'],
          body: ['var(--font-body)', 'sans-serif'],
          accent: ['var(--font-accent)', 'monospace'],
        },
        borderRadius: {
          lg: "var(--radius-lg)",
          md: "var(--radius-md)",
          sm: "var(--radius-sm)",
        },
        boxShadow: {
          soft: "var(--shadow-soft)",
          warm: "var(--shadow-warm)",
          elevated: "var(--shadow-elevated)",
        },
        keyframes: {
          "accordion-down": {
            from: { height: "0" },
            to: { height: "var(--radix-accordion-content-height)" },
          },
          "accordion-up": {
            from: { height: "var(--radix-accordion-content-height)" },
            to: { height: "0" },
          },
          "fade-in": {
            from: { opacity: "0", transform: "translateY(10px)" },
            to: { opacity: "1", transform: "translateY(0)" },
          },
          "slide-in": {
            from: { transform: "translateX(-100%)" },
            to: { transform: "translateX(0)" },
          },
          "pulse-gentle": {
            "0%, 100%": { opacity: "1", transform: "scale(1)" },
            "50%": { opacity: "0.9", transform: "scale(1.02)" },
          },
        },
        animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "fade-in": "fade-in 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          "slide-in": "slide-in 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "pulse-gentle": "pulse-gentle 3s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        },
      },
    },
    plugins: [require("tailwindcss-animate")],
  }