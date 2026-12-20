"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @type {import("../../../../../").Configuration} */
module.exports = {
	mode: "production",
	devtool: "source-map",
	output: { filename: "bundle0.js" },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				parallel: false,
				minify: webpack.javascript.jsMinify,
				minimizerOptions: { compress: { passes: 2 } }
			})
		]
	}
};
