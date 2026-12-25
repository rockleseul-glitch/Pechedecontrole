(function(root){
const F={g:1,kg:1000,t:1e6};
const grams=(v,u)=>v*F[u];
const validSample=s=>Number.isInteger(s.count)&&s.count>0&&s.weight>0&&Number.isFinite(s.weight)&&(s.unit==='g'||s.unit==='kg');
function basin(b,mode){
 const s=b.samples.filter(validSample),count=s.reduce((a,x)=>a+x.count,0),weight=s.reduce((a,x)=>a+grams(x.weight,x.unit),0);
 const mean=count?weight/count:null,bio=mode==='B'&&b.biomass>0?grams(b.biomass,b.bioUnit):null;
 const missing=[];if(!count)missing.push('aucun échantillon');if(mode==='B'&&!bio)missing.push('biomasse absente');
 return{n:s.length,count,weight,mean,bio,number:bio&&mean?bio/mean:null,missing}}
function consolidate(list,mode){
 const r=list.map(b=>({b,...basin(b,mode)})),sum=k=>r.reduce((a,x)=>a+(x[k]||0),0);
 const o={basins:r.length,n:sum('n'),count:sum('count'),weight:sum('weight'),missing:r.filter(x=>x.missing.length).map(x=>x.b.name+' : '+x.missing.join(', ')),bio:null,number:null,mean:null};
 if(!r.length)o.missing=['aucun bassin'];
 if(o.missing.length)return o;
 if(mode==='B'){o.bio=sum('bio');o.number=sum('number');o.mean=o.bio/o.number}else o.mean=o.weight/o.count;
 return o}
const api={grams,validSample,basin,consolidate};
if(typeof module!=='undefined')module.exports=api;else root.Calc=api})(this);
