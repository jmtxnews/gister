// Funcions compartides per index.html i solo.html
// Barreja amb llavor: el mateix dia dona el mateix orde a tothom
function barreja(llista,text){
  let h=[...text].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,7);
  const atzar=()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^h>>>15,1|h);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=llista.length-1;i>0;i--){const j=Math.floor(atzar()*(i+1));[llista[i],llista[j]]=[llista[j],llista[i]];}
  return llista;
}
