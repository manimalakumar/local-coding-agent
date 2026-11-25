const path=require('node:path'),fs=require('node:fs');
const source=path.resolve(process.argv[2]||process.cwd());
const output=path.resolve(process.argv[3]||'/tmp/recharts-dev');
const deps=process.env.LCA_DEPS||'/opt/deps';
const fixture=process.argv[4] ? path.resolve(process.argv[4]) : path.join(__dirname,'data.json');
fs.mkdirSync(output,{recursive:true});
require(path.join(deps,'node_modules/esbuild')).build({
  entryPoints:[path.join(__dirname,'app.jsx')],outfile:path.join(output,'app.js'),bundle:true,
  platform:'browser',format:'iife',nodePaths:[path.join(deps,'node_modules')],
  alias:{recharts:path.join(source,'src/index.ts'),react:path.join(deps,'node_modules/react'),
         'react-dom':path.join(deps,'node_modules/react-dom')},
  plugins:[{name:'fixture',setup(build){build.onResolve({filter:/^\.\/data\.json$/},()=>({path:fixture}));}}],
  define:{'process.env.NODE_ENV':'"production"','__RECHARTS_VERSION__':JSON.stringify(process.env.LCA_BUILD_LABEL||'3.0.2 source')},
  logLevel:'warning'
}).then(()=>fs.copyFileSync(path.join(__dirname,'index.html'),path.join(output,'index.html')))
  .catch(error=>{console.error(error.message);process.exit(1)});
