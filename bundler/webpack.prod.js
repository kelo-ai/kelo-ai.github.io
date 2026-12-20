const { merge } = require('webpack-merge')
const commonConfiguration = require('./webpack.common.js')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')

module.exports = merge(
    commonConfiguration,
    {
        mode: 'production',
        // Terser's compress step breaks React 17 with today's dependency
        // versions ("Cannot read properties of null (reading 'element')").
        // Unminified costs ~180 KB gzipped, small next to the 3D models.
        optimization: { minimize: false },
        plugins:
        [
            new CleanWebpackPlugin()
        ]
    }
)
