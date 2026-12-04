/*  no-undef */
const path = require('path')

const CopyPlugin = require('copy-webpack-plugin')
const DependencyExtractionWebpackPlugin = require('@wordpress/dependency-extraction-webpack-plugin')

const FOLDER_SOURCE = './source'

module.exports = {
  entry: {
    'blocks/events-list/index': FOLDER_SOURCE + '/blocks/events-list/index.js',
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'build'),
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  plugins: [
    new DependencyExtractionWebpackPlugin(),
    new CopyPlugin({
      patterns: [
        {
          context: FOLDER_SOURCE,
          from: 'blocks/events-list/block.json',
          to: './blocks/events-list/',
        },
        {
          context: FOLDER_SOURCE,
          from: '**/*.php',
          to: './',
        },
        {
          context: FOLDER_SOURCE,
          from: '**/*.txt',
          to: './',
        },
      ],
    }),
  ],
}
