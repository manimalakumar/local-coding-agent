// Trusted preparation only. Never copy this release-control configuration or
// its dependencies into a measured coding/review sandbox.
const path = require('node:path');
const fs = require('node:fs');
const root = path.resolve(__dirname, '../../..');
const version = process.argv[2];
if (!['3.0.2', '3.6.0'].includes(version)) throw Error('Choose a pinned screening release');
const deps = path.join(root, '.local/trusted/recharts6075', version);
const esbuild = require(path.join(deps, 'node_modules/esbuild'));
const output = path.join(deps, 'build');
fs.mkdirSync(output, {recursive:true});
esbuild.buildSync({
  absWorkingDir: root,
  entryPoints: ['repro/recharts6075/app.jsx'],
  outfile: path.join(output, 'app.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  nodePaths: [path.join(deps, 'node_modules')],
  define: {'process.env.NODE_ENV': '"production"', '__RECHARTS_VERSION__': JSON.stringify(version)},
  sourcemap: false,
  logLevel: 'warning'
});
console.log(JSON.stringify({version, build: 'completed'}));
