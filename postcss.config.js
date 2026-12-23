import lightTheme from './scripts/postcss-light-theme.mjs';

export default {
  plugins: [(await import('tailwindcss')).default, (await import('autoprefixer')).default, lightTheme()],
};
