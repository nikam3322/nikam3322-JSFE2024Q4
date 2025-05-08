const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: {
    auth: './src/authorization-page/index.ts',
    main: './src/main-page/main-index.ts',
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.scss$/i,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/authorization-page/index.html',
      filename: 'index.html',
      chunks: ['auth'],
    }),
    new HtmlWebpackPlugin({
      template: './src/main-page/main-index.html',
      filename: 'main-page.html',
      chunks: ['main'],
    }),
    new CopyPlugin({
      patterns: [
        { from: './src/authorization-page/style.css', to: 'style.css' },
        { from: './src/main-page/main-style.css', to: 'main-style.css' },
        { from: './src/assets', to: 'assets' },
      ],
    }),
  ],
  devServer: {
    static: path.resolve(__dirname, 'dist'),
    port: 3000,
  },
  mode: 'development',
};
