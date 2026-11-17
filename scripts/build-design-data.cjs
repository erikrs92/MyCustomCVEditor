const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'designs/catalog.json'),'utf8'));
const data={};
for(const entry of catalog){
  const config=JSON.parse(fs.readFileSync(path.join(root,entry.config),'utf8'));
  const demo=JSON.parse(fs.readFileSync(path.join(root,entry.demo),'utf8'));
  if(data[entry.id]||config.id!==entry.id||config.design.designId!==entry.id||
    !Array.isArray(config.sections)||!Array.isArray(demo.data?.sections)){
    throw new Error('Invalid design data: '+entry.id);
  }
  data[entry.id]={name:entry.name,category:entry.category,css:entry.css,thumbnail:entry.thumbnail,config,demo};
}
const output='// Generated from each design\'s config.json and demo.json. Run node scripts/build-design-data.cjs.\n'+
  'const DESIGN_DATA='+JSON.stringify(data,null,2)+';\n';
const target=path.join(root,'designs/data.js');
if(process.argv.includes('--check')){
  if(fs.readFileSync(target,'utf8')!==output)throw new Error('Design data is out of date. Run node scripts/build-design-data.cjs.');
  console.log('Design data is synchronized: '+catalog.length+' designs.');
}else{
  fs.writeFileSync(target,output);
  console.log('Built local design data: '+catalog.length+' designs.');
}
