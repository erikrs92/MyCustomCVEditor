const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/design-content.js'),'utf8'),context);
const {applyLayout}=vm.runInContext('DesignContent',context);
const recommendations=[
  {key:'profile',title:'Perfil',type:'text',layout:{zone:'main',width:'full',cols:'1'}},
  {key:'skills',title:'Habilidades',type:'tags',layout:{zone:'side',width:'full',cols:'1'}}
];
const createSection=(title,type)=>({id:'new-'+title,title,type,text:'',items:[]});
const canonicalHeading=title=>title==='Skills'?'Habilidades':title;

test('layout preserves custom content, duplicates and renamed keyed sections without mutating the source',()=>{
  const original=[
    {id:'custom',title:'Proyectos propios',type:'text',text:'Keep me',zone:'foot'},
    {id:'skills',title:'Skills',type:'tags',text:'CSS, SQL',width:'half'},
    {id:'profile',title:'Mi presentación',sectionKey:'profile',type:'text',text:'Original bio'},
    {id:'skills-2',title:'Habilidades',type:'tags',text:'Git'}
  ];
  const before=JSON.stringify(original);
  const result=applyLayout(original,recommendations,createSection,canonicalHeading);
  assert.deepEqual(Array.from(result,section=>section.id),['profile','skills','skills-2','custom']);
  assert.equal(result[0].title,'Mi presentación');
  assert.equal(result[0].text,'Original bio');
  assert.equal(result[1].text,'CSS, SQL');
  assert.equal(result[2].text,'Git');
  assert.equal(result[3].zone,'foot');
  assert.equal(JSON.stringify(original),before);
});

test('missing recommended sections are empty and applying twice does not duplicate them',()=>{
  const original=[{id:'wrong-type',title:'Habilidades',type:'text',text:'Do not convert me'}];
  const first=applyLayout(original,recommendations,createSection,canonicalHeading);
  assert.equal(first.length,3);
  assert.equal(first[0].text,'');
  assert.equal(first[1].type,'tags');
  assert.equal(first[2].text,'Do not convert me');
  const second=applyLayout(first,recommendations,createSection,canonicalHeading);
  assert.deepEqual(JSON.parse(JSON.stringify(second)),JSON.parse(JSON.stringify(first)));
});

test('every catalog design has synchronized local configuration and a demo matching its recommendations',()=>{
  const root=path.join(__dirname,'..');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'designs/catalog.json'),'utf8'));
  vm.runInContext(fs.readFileSync(path.join(root,'designs/data.js'),'utf8'),context);
  const data=vm.runInContext('DESIGN_DATA',context);
  for(const entry of catalog){
    assert.ok(fs.existsSync(path.join(root,entry.css)));
    assert.ok(fs.existsSync(path.join(root,entry.thumbnail)));
    const config=JSON.parse(fs.readFileSync(path.join(root,entry.config),'utf8'));
    const demo=JSON.parse(fs.readFileSync(path.join(root,entry.demo),'utf8'));
    assert.deepEqual(JSON.parse(JSON.stringify(data[entry.id].config)),config);
    assert.deepEqual(JSON.parse(JSON.stringify(data[entry.id].demo)),demo);
    for(const section of config.sections){
      const sample=demo.data.sections.find(item=>item.sectionKey===section.key);
      assert.ok(sample,entry.id+': missing '+section.key);
      assert.equal(sample.type,section.type);
      assert.ok(sample.type==='entries'?sample.items.length:sample.text.trim(),entry.id+': empty demo section');
    }
  }
});
