const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
module.exports=({
    mode: "development",
     entry:"./src/index.js",
      output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].bundle.js',
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src/*'), // maps @something to path/to/something
    },
  },
  module: {
  rules: [
    {
      test: /\.(?:js|jsx)$/,
      exclude: /node_modules/,
      use: {
        loader: 'babel-loader',
        options: {
          targets: "defaults",
          presets: [
            "@babel/preset-env","@babel/preset-react"
          ]
        }
      }
      
    },
    {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
  ]
},
plugins: [new HtmlWebpackPlugin(
    {
        template:"./public/index.html",
        path:'index.html '
    }
)],

})