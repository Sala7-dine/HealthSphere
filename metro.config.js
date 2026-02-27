const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

config.server = {
  ...config.server,
  enhanceMiddleware: (middleware) => {
    return (req, res, next) => {
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
      res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
      
      return middleware(req, res, next);
    };
  },
};

const { resolver } = config;


// Ensure .sql is handled
if (!resolver.sourceExts.includes("sql")) {
  resolver.sourceExts.push("sql");
}
// Ensure .wasm is handled as an asset
if (!resolver.assetExts.includes("wasm")) {
  resolver.assetExts.push("wasm");
}

module.exports = withNativeWind(config, { input: "./global.css" });