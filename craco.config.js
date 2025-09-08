module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.resolve.fallback = {
        fs: false,
        https: false,
        http: false,
        stream: false,
        zlib: false,
      };
      return webpackConfig;
    },
  },
};
