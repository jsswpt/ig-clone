export default ({ env }) => ({
  plugins: {
    autoprefixer: {},
    // cssnano uses its default preset when no options are provided.
    cssnano: env === "production" ? {} : false,
  },
});
