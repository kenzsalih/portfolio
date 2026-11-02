export const designTokens = {
  spacing: { xs: "0.5rem", sm: "0.75rem", md: "1rem", lg: "1.5rem", xl: "2rem", "2xl": "3rem", "3xl": "5rem", "4xl": "7rem" },
  radius: { lg: "0.75rem", xl: "1rem", "2xl": "1.5rem" },
  duration: { fast: 0.15, base: 0.25, slow: 0.45 },
  zIndex: { base: 0, header: 30, overlay: 40, modal: 50, toast: 60 },
  container: { content: "72rem", wide: "88rem" },
} as const;

export const easing = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
} as const;
