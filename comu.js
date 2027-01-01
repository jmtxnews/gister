// Funcions compartides per index.html i solo.html
// Barreja amb llavor: el mateix dia dona el mateix orde a tothom
function barreja(llista,text){
  let h=[...text].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,7);
  const atzar=()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^h>>>15,1|h);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=llista.length-1;i>0;i--){const j=Math.floor(atzar()*(i+1));[llista[i],llista[j]]=[llista[j],llista[i]];}
  return llista;
}

// Totes les pistes d'una llista, pàgina a pàgina (Deezer no les dona totes de colp)
async function pistesDe(id){
  let tot=[], d;
  do{d=await deezer(`playlist/${id}/tracks?limit=500&index=${tot.length}`);tot=tot.concat(d.data.map(t=>t.id));}
  while(d.next&&d.data.length&&tot.length<5000);
  return tot;
}
// Memòria del que ja ha sonat en este aparell
function jaSonades(){try{return JSON.parse(localStorage.sonades)||[];}catch(e){return [];}}
function apunta(id){try{localStorage.sonades=JSON.stringify([...jaSonades().filter(x=>x!==id),id].slice(-3000));}catch(e){}}
// Primer les que no han sonat mai, a l'atzar; després, les més antigues
function ordena(ids){
  const pos=new Map(jaSonades().map((x,i)=>[x,i]));
  return barreja(ids.filter(x=>!pos.has(x)),String(Math.random())).concat(ids.filter(x=>pos.has(x)).sort((a,b)=>pos.get(a)-pos.get(b)));
}
