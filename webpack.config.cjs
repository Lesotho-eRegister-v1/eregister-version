const path = require("path");

module.exports = {
  mode: "production",

  entry: "./src/main.jsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "version-label.bundle.js",

    // expose to window (important for Bahmni)
    // library: "BahmniVersionLabel",
    // libraryTarget: "window",

    // force single file (no splitting)
    chunkFilename: "[name].js",
    clean: true
  },

  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader"
        }
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"]
      }
    ]
  },

  resolve: {
    extensions: [".js", ".jsx"]
  },

  optimization: {
    splitChunks: false,
    runtimeChunk: false
  }
};