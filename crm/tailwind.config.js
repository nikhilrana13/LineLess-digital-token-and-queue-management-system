/** @type {import('tailwindcss').Config} */
const v = (n) => `rgb(var(--ll-${n}) / <alpha-value>)`;
const status = (n) => ({ DEFAULT: v(n), soft: v(`${n}-soft`), text: v(`${n}-text`) });

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary: { DEFAULT: v("primary"), hover: v("primary-hover"), active: v("primary-active"), soft: v("primary-soft"), "soft-hover": v("primary-soft-hover"), "soft-active": v("primary-soft-active") },
        secondary: v("secondary"),
        accent: { DEFAULT: v("accent"), line: v("accent-line"), soft: v("accent-soft"), text: v("accent-text") },
        canvas: v("canvas"),
        sidebar: { DEFAULT: v("sidebar"), active: v("sidebar-active") },
        header: v("header"),
        card: v("card"),
        elevated: v("elevated"),
        hover: v("hover"),
        pressed: v("pressed"),
        input: v("input"),
        content: { DEFAULT: v("text"), secondary: v("text-secondary"), muted: v("text-muted"), disabled: v("text-disabled"), inverse: v("text-inverse") },
        line: { DEFAULT: v("border"), subtle: v("border-subtle"), strong: v("border-strong") },
        ring: v("ring"),
        success: status("success"),
        warning: status("warning"),
        danger: { ...status("danger"), hover: v("danger-hover"), active: v("danger-active") },
        info: status("info"),
        surface: v('card'),
        focus: v('ring'),
      },
      fontFamily: { sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"] },
      fontSize: {
        token: ["48px", { lineHeight: "52px", fontWeight: "600" }],
        stat: ["28px", { lineHeight: "34px", fontWeight: "500" }],
        page: ["24px", { lineHeight: "32px", fontWeight: "600" }],
        section: ["18px", { lineHeight: "26px", fontWeight: "600" }],
        title: ["15px", { lineHeight: "22px", fontWeight: "600" }],
        body: ["15px", { lineHeight: "22px" }],
        small: ["13px", { lineHeight: "18px" }],
        label: ["13px", { lineHeight: "18px", fontWeight: "500" }],
        button: ["14px", { lineHeight: "20px", fontWeight: "500" }],
      },
      borderRadius: { sm: "4px", md: "6px", lg: "8px", xl: "12px" },
      boxShadow: {
        menu: "0 4px 12px rgb(23 32 29 / 0.10)",
        modal: "0 20px 48px rgb(23 32 29 / 0.18)",
      },
      spacing: { sidebar: "240px", "sidebar-collapsed": "64px", drawer: "280px", header: "56px" },
    },
  },
  plugins: [],
}

