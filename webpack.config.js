const webpack = require("webpack");

module.exports = {
  entry: "./src/index.tsx",
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".json"],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "ts-loader",
        },
      },
    ],
  },
  plugins: [
    new webpack.EnvironmentPlugin({
      HOST: process.env.HOST || "0.0.0.0",
      PORT: process.env.PORT || "3000",
      API_SERVER_URL: process.env.API_SERVER_URL || "http://localhost:3000/api",
    }),
  ],
};
