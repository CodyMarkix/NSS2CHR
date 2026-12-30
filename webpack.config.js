import projectpack from './package.json' with { type: 'json' };
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import webpack from 'webpack';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
		entry: projectpack.main,
		output: {
				filename: 'nss2chr.min.js',
				path: path.resolve(__dirname, 'build')
		},
		target: 'node',
		mode: 'development',
		plugins: [
				new webpack.optimize.LimitChunkCountPlugin({
						maxChunks: 1,
				})
		],
		module: {
				rules: [
						{test: /\.node$/, use: 'node-loader'}
				]
		}
};
