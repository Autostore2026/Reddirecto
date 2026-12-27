const fs=require('fs'),vm=require('vm'),assert=require('assert');
const elements=new Map();
class Element{
  constructor(id){this.id=id;this.innerHTML='';this.textContent='';this.value='';this.style={};this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
  querySelector(s){return s==='.workProfile'?null:element(s)}
  querySelectorAll(){return []}
  insertBefore(){}
  insertAdjacentHTML(pos,h){this.innerHTML=pos==='afterbegin'?h+this.innerHTML:this.innerHTML+h}
  remove(){}
}
function element(id){if(!elements.has(id))elements.set(id,new Element(id));return elements.get(id)}
const document={getElementById:element,querySelector:s=>s==='.workProfile'?null:element(s),querySelectorAll:()=>[],createElement:s=>element(s),addEventListener(){},body:{appendChild(){}}};
const storage=new Map(),localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
const context=vm.createContext({document,localStorage,console,Date,URL,FormData:class{},navigator:{},location:{protocol:'file:'},window:{scrollTo(){},addEventListener(){},print(){}},setTimeout(){},clearTimeout(){}});
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?:\s+src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
  const code=m[1]?fs.readFileSync(m[1],'utf8'):m[2];
  vm.runInContext(code,context,{filename:m[1]||'index.html'});
}
element('email').value='cliente@directo.demo';element('password').value='Cliente2026!';
vm.runInContext('login()',context);
assert.match(element('sideItems').innerHTML,/Mis compras actuales activas/);
assert.match(element('dashContent').innerHTML,/badgeStars/);
assert.match(element('dashContent').innerHTML,/Propuestas recientes/);
assert.match(element('dashContent').innerHTML,/Realizar el pago/);
for(const [name,expected] of [
  ['Mis compras actuales activas','tabla de amortización'],
  ['Cotizaciones enviadas','Ver negociación'],
  ['Buscador de artículos y ofertas','clientSearch'],
  ['Directorio de establecimientos','directorySearch'],
  ['Estatus comercial y reclamos','Cómo se asignan las insignias'],
  ['Invitar a otro cliente','Abrir WhatsApp'],
  ['Mi perfil, usuario y contraseña','Solicitar corrección de identidad']
]){
  vm.runInContext('selectMenu({textContent:'+JSON.stringify(name)+',classList:{toggle(){}}},'+JSON.stringify(name)+')',context);
  assert.ok(element('dashContent').innerHTML.includes(expected),name+' no muestra '+expected);
}
element('email').value='comercio@directo.demo';element('password').value='Comercio2026!';
vm.runInContext('login(); selectMenu({textContent:"Vitrina y catálogo",classList:{toggle(){}}},"Vitrina y catálogo")',context);
assert.match(element('dashContent').innerHTML,/Publicar producto/);
assert.match(element('dashContent').innerHTML,/name="photo"/);
console.log('Correcto: perfil comprador, siete pestañas y vitrina del establecimiento.');
