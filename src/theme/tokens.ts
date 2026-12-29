import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        ink: { value: "#2A0E12" },
        cream: { value: "#F6EFE4" },
        wine: { value: "#8E1B24" },
        velvet: { value: "#4A1017" },
        gold: { value: "#E9B44C" },
        cover: {
          teal: { value: "#1F4E4A" },
          red: { value: "#B3262F" },
          indigo: { value: "#3B3A6B" },
          plum: { value: "#5B3566" },
          olive: { value: "#6B5A2A" },
          black: { value: "#20150F" },
        },
      },
      fonts: {
        heading: { value: "'Playfair Display', Georgia, serif" },
        body: { value: "'DM Sans', sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: "{colors.wine}" },
          contrast: { value: "white" },
          fg: { value: "{colors.wine}" },
          subtle: { value: "#F8E4E6" },
          muted: { value: "#EFC9CD" },
          emphasized: { value: "#E3A8AE" },
          focusRing: { value: "{colors.wine}" },
        },
      },
    },
  },
  globalCss: {
    html: {
      scrollBehavior: "smooth",
      "@media (prefers-reduced-motion: reduce)": { scrollBehavior: "auto" },
    },
    body: { bg: "cream", color: "ink" },
  },
})

export const system = createSystem(defaultConfig, config)
