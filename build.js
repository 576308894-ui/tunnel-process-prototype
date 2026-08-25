const fs=require('fs');
const path=require('path');
const src=__dirname;
const out=path.join(src,'dist');
const entries=['index.html','manifest.webmanifest','sw.js','assets'];
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
for(const item of entries){
  const from=path.join(src,item),to=path.join(out,item);
  fs.cpSync(from,to,{recursive:true});
}
console.log(`Build completed: ${out}`);
