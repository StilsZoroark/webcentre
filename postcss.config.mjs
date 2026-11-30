// PostCSS config — used by Next.js Webpack production build (next build --no-turbo)
// Tailwind v4 ships its PostCSS integration as a separate package.
// The dev server uses @tailwindcss/turbopack (configured in next.config.ts).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
