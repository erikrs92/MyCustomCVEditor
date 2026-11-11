const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

function loadI18n(){
  const storage=new Map();
  const context=vm.createContext({
    localStorage:{
      getItem:key=>storage.get(key)??null,
      setItem:(key,value)=>storage.set(key,value)
    }
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/i18n.js'),'utf8'),context);
  return vm.runInContext('I18n',context);
}

test('standard CV headings follow the language and round-trip without changing source titles',()=>{
  const i18n=loadI18n();
  const titles=['Contacto','Perfil','Experiencia','Educación','Habilidades','Idiomas','Certificaciones'];
  i18n.setLanguage('en');
  assert.deepEqual(titles.map(title=>i18n.heading(title)),
    ['Contact','Profile','Experience','Education','Skills','Languages','Certifications']);
  i18n.setLanguage('es');
  assert.deepEqual(titles.map(title=>i18n.heading(title)),titles);
});

test('custom headings remain unchanged even if they match an interface translation',()=>{
  const i18n=loadI18n();
  i18n.setLanguage('en');
  for(const title of ['Mi trayectoria','Texto','Diseño','Experiencia de voluntariado',' <Proyecto> ']){
    assert.equal(i18n.heading(title),title);
  }
});

test('English standard headings map back to Spanish for section detection',()=>{
  const i18n=loadI18n();
  assert.equal(i18n.canonicalHeading('Education'),'Educación');
  assert.equal(i18n.canonicalHeading('Skills'),'Habilidades');
  assert.equal(i18n.heading('Experience'),'Experiencia');
  i18n.setLanguage('en');
  assert.equal(i18n.heading(' EDUCACIÓN '),'Education');
});
