var path = require('path');
var webpack = require('webpack');
var DirectoryNamedWebpackPlugin = require("directory-named-webpack-plugin");
const UglifyJsPlugin = require('uglifyjs-webpack-plugin');
//const UglifyJsPlugin = require('uglify-js');
var jquery = require('jquery');
var $ = require("jquery");
var HtmlWebpackPlugin = require('html-webpack-plugin');
var CSPWebpackPlugin = require('csp-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const merge = require('webpack-merge');
const common = require('./webpack.common.js');


module.exports = merge(common, {
  entry: path.resolve(__dirname, './app/app.jsx' ),
  output: {
    path: __dirname,
    filename: '../../server/public/bundle.js'
  },
  resolve: {
    alias: {
      App$: path.resolve(__dirname, './'),

    },
    extensions: ['.js', '.jsx'],
    modules: [
     path.join(__dirname, "../../node_modules"),
   ],
    plugins: [
      /*new DirectoryNamedWebpackPlugin(),*/ require('autoprefixer'), new webpack.ProvidePlugin({
        '$': 'jquery',
        'jQuery': 'jquery',
        'window.jQuery': 'jquery'
      }),
      new HtmlWebpackPlugin(),
      new UglifyJsPlugin({
             sourceMap: true
           }),
           new webpack.DefinePlugin({
       'process.env.NODE_ENV': JSON.stringify('production')
     })
      /*new webpack.DefinePlugin({
      'process.env': {
        'NODE_ENV': JSON.stringify('production')
      }
    }),*/
     // Use uglify plugin for minification
    //new webpack.optimize.UglifyJsPlugin()
    //UglifyJsPlugin,
    /*new UglifyJsPlugin({
    uglifyOptions: {
      ecma: 8,
      warnings: false,
      parse: {...options},
      compress: {...options},
      mangle: {
        ...options,
        properties: {
          // mangle property options
        }
      },
      output: {
        comments: false,
        beautify: false,
        ...options
      },
      toplevel: false,
      nameCache: null,
      ie8: false,
      keep_classnames: undefined,
      keep_fnames: false,
      safari10: false,
    }
  }),*/
    /*new CompressionPlugin({
      asset: "[path].gz[query]",
      algorithm: "gzip",
      test: /\.js$|\.css$|\.html$/,
      threshold: 10240,
      minRatio: 0.8
    })*/
    ]
  },
  module: {
    rules: [{
        test: /\.scss$/,
        use: [{
          loader: "style-loader" // creates style nodes from JS strings
        }, {
          loader: "css-loader" // translates CSS into CommonJS
        }, {
          loader: "sass-loader" // compiles Sass to CSS
        }],
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          { loader: 'css-loader', options: { importLoaders: 1 } },
          'postcss-loader'
        ]
      },
      {
        test: require.resolve('jquery'),
        use: [{
            loader: 'expose-loader',
            options: 'jQuery'
          }, {
            loader: 'expose-loader',
            options: '$'
          },
          {
            loader: 'expose-loader',
            options: 'window.jQuery'
          }
        ]
      },
      {
        test: /\.jsx$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['react', 'es2015', 'stage-0']
            //plugins: [require('@babel/plugin-proposal-object-rest-spread')]
          }
        }
      },
      {
        test: /\.js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['react', 'es2015', 'stage-0'],
            //plugins: [require('uglifyjs-webpack-plugin')]
          }
        }
      },
      {
        test: /\.(jpe?g|png|gif|svg)$/i,
        loaders: [
            'file-loader?hash=sha512&digest=hex&name=[hash].[ext]',
            'image-webpack-loader?bypassOnDebug&optimizationLevel=7&interlaced=false'
        ]
      }
    ]
  },
  /*optimization: {
      minimizer: [
        new UglifyJsPlugin({sourceMap:true})
      ]
    },*/
    mode: 'production',
    devtool: 'source-map',
  //comment this line to reduce size
  //devtool: 'cheap-module-eval-source-map'
});
