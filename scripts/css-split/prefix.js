const fs=require('fs'),path=require('path');
const postcss=require(path.resolve('node_modules/postcss')),ap=require(path.resolve('node_modules/autoprefixer'));
const [,,dir,outdir]=process.argv;
fs.mkdirSync(outdir,{recursive:true});
const mini={postcssPlugin:'mini',OnceExit(root){root.walkComments(c=>c.remove());root.walk(n=>{n.raws.before='';n.raws.after='';if(n.type==='decl'){n.raws.between=':';n.value=n.value.replace(/\s+/g,' ').trim()}if(n.type==='rule'){n.raws.between='';n.selector=n.selector.replace(/\s*\n\s*/g,' ').replace(/\s*,\s*/g,',')}if(n.type==='atrule'){n.raws.between='';n.raws.afterName=' '}n.raws.semicolon=false});root.raws.after='\n'}};
(async()=>{for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('seg-'))){const r=await postcss([ap({overrideBrowserslist:['defaults','iOS >= 14','Safari >= 14']}),mini]).process(fs.readFileSync(path.join(dir,f),'utf8'),{from:undefined});fs.writeFileSync(path.join(outdir,f),r.css)}})();
