 import { resolve } from 'path';
 import HtmlWebpackPlugin from 'html-webpack-plugin';

 export const entry = {
  app: './src/index.js',
};
export const plugins = [
  new HtmlWebpackPlugin({
    title: 'Production',
    template: "./src/template.html",
  }),
];
export const module = {
  rules: [
    {
      test: /\.css$/i,
      use: ["style-loader", "css-loader"],
    },
    {
      test: /\.(png|svg|jpg|jpeg|gif)$/i,
      type: "asset/resource",
    }
  ],
};
export const output = {
  filename: '[name].bundle.js',
  path: resolve(__dirname, 'dist'),
  clean: true,
};