(function(root){
const node=typeof module!=='undefined',Calc=node?require('./calculations.js'):root.Calc,L=node?require('../vendor/pdf-lib.min.js'):root.PDFLib;
const n=(v,d=2)=>v==null?'—':v.toLocaleString('fr-FR',{maximumFractionDigits:d}),g=v=>v==null?'—':n(v)+' g',kg=v=>v==null?'—':n(v/1000,3)+' kg',eff=v=>v==null?'—':n(Math.round(v),0),fr=d=>d.split('-').reverse().join('/');
async function buildPdf(o,logo){
 const doc=await L.PDFDocument.create(),font=await doc.embedFont(L.StandardFonts.Helvetica),bold=await doc.embedFont(L.StandardFonts.HelveticaBold);
 const blue=L.rgb(.04,.23,.36),ink=L.rgb(.06,.13,.18),pale=L.rgb(.92,.95,.97),red=L.rgb(.65,.16,.16),W=595,H=842,M=42;let p,y;
 const clean=s=>[...String(s??'').replace(/\s/g,' ')].map(c=>{try{font.encodeText(c);return c}catch{return'?'}}).join('');
 const add=()=>{p=doc.addPage([W,H]);y=H-M},need=h=>{if(y-h<60)add()};
 const wrap=(s,f,z,max)=>{const out=[''];for(let w of clean(s).split(' ')){let t=out.at(-1)?out.at(-1)+' '+w:w;if(f.widthOfTextAtSize(t,z)<=max){out[out.length-1]=t;continue}if(out.at(-1))out.push('');for(const c of w){if(f.widthOfTextAtSize(out.at(-1)+c,z)>max)out.push('');out[out.length-1]+=c}}return out};
 const text=(s,{z=11,f=font,color=ink,center}={})=>{for(const l of wrap(s,f,z,W-2*M)){need(z+5);y-=z+5;p.drawText(l,{x:center?(W-f.widthOfTextAtSize(l,z))/2:M,y,size:z,font:f,color})}};
 const head=s=>{need(240);y-=12;text(s,{z:14,f:bold,color:blue});y-=6};
 const table=(rows,widths,header)=>{const row=(r,h)=>{const cells=r.map((c,i)=>wrap(c,h?bold:font,10,widths[i]-10)),ht=Math.max(...cells.map(c=>c.length))*13+7;
   if(y-ht<60){add();if(header&&!h)row(header,true)}
   if(h)p.drawRectangle({x:M,y:y-ht,width:widths.reduce((a,b)=>a+b),height:ht,color:pale});let x=M;
   cells.forEach((c,i)=>{c.forEach((l,j)=>p.drawText(l,{x:x+5,y:y-13-j*13,size:10,font:h?bold:font,color:ink}));x+=widths[i]});y-=ht;
   p.drawLine({start:{x:M,y},end:{x,y},thickness:.5,color:L.rgb(.7,.76,.8)})};
  if(header){need(60);row(header,true)}rows.forEach(r=>row(r));y-=8};
 const pairs=a=>{need(a.length*20);table(a,[220,291])};
 add();
 if(logo){const im=await doc.embedPng(logo);p.drawImage(im,{x:(W-280)/2,y:y-280,width:280,height:280});y-=295}
 text('RAPPORT DE PÊCHE DE CONTRÔLE',{z:20,f:bold,color:blue,center:true});y-=30;
 pairs([['Ferme',o.farm||'—'],['Opération',o.name||'—'],['Date de réalisation',fr(o.date)],['Technicien',o.tech||'—'],['Mode de calcul',o.mode==='A'?'Poids moyen uniquement':'Poids moyen, biomasse et effectif estimé'],['État',o.done?'Terminée':'Provisoire (opération non validée)']]);
 add();
 for(const b of o.basins){const r=Calc.basin(b,o.mode);head('Bassin : '+b.name);
  if(r.missing.length)text('Incomplet : '+r.missing.join(', '),{color:red});
  pairs([['Type de structure',b.type||'—'],...(b.species?[['Espèce',b.species]]:[]),['Nombre d’échantillons',r.n],...(o.mode==='B'?[['Biomasse totale',kg(r.bio)]]:[]),['Poissons échantillonnés',r.count],['Poids total des échantillons',g(r.weight)],['Poids moyen du bassin',g(r.mean)],...(o.mode==='B'?[['Effectif estimé',eff(r.number)]]:[])]);
  if(r.n)table(b.samples.map((s,i)=>[i+1,s.count,g(Calc.grams(s.weight,s.unit)),g(Calc.grams(s.weight,s.unit)/s.count)]),[70,111,165,165],['Éch.','Poissons','Poids total','Poids moyen'])}
 const all=Calc.consolidate(o.basins,o.mode),ok=o.basins.filter(b=>!Calc.basin(b,o.mode).missing.length),t=all.missing.length?Calc.consolidate(ok,o.mode):all;
 head(all.missing.length?'Résultats PROVISOIRES (consolidation incomplète)':'Résultats consolidés');
 if(all.missing.length)text('Manquant : '+all.missing.join(' ; '),{color:red});
 if(ok.length)pairs([['Bassins pris en compte',ok.length+' sur '+o.basins.length],['Échantillons',t.n],['Poissons pesés',t.count],...(o.mode==='B'?[['Biomasse totale consolidée',kg(t.bio)],['Effectif total estimé',eff(t.number)]]:[]),['Poids moyen général',g(t.mean)]]);
 else text('Aucun bassin complet.');
 head('Observations');if(o.notes)text(o.notes);o.basins.filter(b=>b.notes).forEach(b=>text(b.name+' : '+b.notes));
 need(110);for(let i=0;i<4;i++){y-=24;p.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.5,color:L.rgb(.7,.76,.8)})}
 const pages=doc.getPages(),today=new Date().toLocaleDateString('fr-FR');
 pages.forEach((q,i)=>q.drawText(clean(`Généré le ${today} — Page ${i+1} / ${pages.length}`),{x:M,y:28,size:9,font,color:blue}));
 return doc.save()}
if(node)module.exports=buildPdf;else root.buildPdf=buildPdf})(this);
