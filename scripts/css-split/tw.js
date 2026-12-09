const fs=require('fs'),path=require('path');
const postcss=require(path.resolve('node_modules/postcss'));
const tw=require(path.resolve('node_modules/tailwindcss')),ap=require(path.resolve('node_modules/autoprefixer'));
const [,,inp,out]=process.argv;
postcss([tw(path.resolve('tailwind.config.ts')),ap()]).process(fs.readFileSync(inp,'utf8'),{from:path.resolve('app/globals.css')}).then(r=>{fs.writeFileSync(out,r.css);console.log(out,r.css.length)}).catch(e=>{console.error(e.message);process.exit(1)});
