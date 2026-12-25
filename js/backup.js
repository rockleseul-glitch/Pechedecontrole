(function(root){
const Calc=typeof module!=='undefined'?require('./calculations.js'):root.Calc;
function check(d){
 const no=m=>{throw new Error(m)},txt=(o,...k)=>k.every(x=>o[x]==null||typeof o[x]==='string'),ids=new Set();
 const id=o=>{if(!o||!/^\w+$/.test(o.id)||ids.has(o.id))no('identifiant absent ou en double');ids.add(o.id)};
 if(!d||d.app!=='peche-de-controle')no('ce fichier ne vient pas de Pêche de contrôle');
 if(d.version!==1||!Array.isArray(d.ops))no('version de sauvegarde incompatible');
 d.ops.forEach((o,i)=>{const at='opération '+(i+1)+' : ';id(o);
  if(!/^\d{4}-\d\d-\d\d$/.test(o.date)||(o.mode!=='A'&&o.mode!=='B')||!Array.isArray(o.basins)||!txt(o,'name','farm','tech','notes'))no(at+'champ obligatoire absent ou incorrect');
  o.basins.forEach(b=>{id(b);if(typeof b.name!=='string'||!txt(b,'type','species','notes')||!Array.isArray(b.samples))no(at+'bassin incorrect');
   if(b.biomass!=null&&!(b.biomass>0&&Number.isFinite(b.biomass)&&['g','kg','t'].includes(b.bioUnit)))no(at+'biomasse incorrecte ('+b.name+')');
   b.samples.forEach(s=>{if(!s||!Calc.validSample(s))no(at+'échantillon incorrect ('+b.name+')');id(s)})})});
 return d}
if(typeof module!=='undefined')module.exports=check;else root.checkBackup=check})(this);
