/* Used only by the exported portfolio website. No remote writes or local server. */
'use strict';
(() => {
 const load=fetch('./snapshot.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Snapshot not available');return r.json();});
 function dcf(input){
  const keys=['revenue','growth','mature','margin','tax','da','capex','nwc','wacc','terminal'];
  const d=Object.fromEntries(keys.map(k=>[k,String(input[k]??'').trim()===''?NaN:Number(input[k])]));
  const between=(x,a,b)=>x>=a&&x<=b;
  if(!Object.values(d).every(Number.isFinite)||!(d.revenue>0&&d.revenue<=1e9)||!between(d.growth,-95,100)||!between(d.mature,-95,100)||!between(d.margin,-100,100)||!['tax','da','capex','nwc'].every(k=>between(d[k],0,100))||!(d.wacc>0&&d.wacc<=100&&d.terminal>=-20&&d.terminal<d.wacc))throw Error('Invalid assumptions: check growth, costs, taxes and WACC > terminal growth');
  let rev=d.revenue;const rows=[];const w=d.wacc/100,g=d.terminal/100;
  for(let i=0;i<10;i++){const rate=(d.growth+(d.mature-d.growth)*i/9)/100,prev=rev;rev*=1+rate;const ebit=rev*d.margin/100,nopat=ebit-Math.max(ebit,0)*d.tax/100,da=rev*d.da/100,capex=rev*d.capex/100,nwc=(rev-prev)*d.nwc/100,fcff=nopat+da-capex-nwc;rows.push({year:i+1,growth:rate*100,revenue:rev,ebit,nopat,da,capex,nwc,fcff,pv:fcff/(1+w)**(i+1)});}
  const pv=rows.reduce((s,r)=>s+r.pv,0),tr=rev*(1+g),te=tr*d.margin/100,tf=te-Math.max(te,0)*d.tax/100+tr*(d.da-d.capex)/100-(tr-rev)*d.nwc/100,tv=tf>0?tf/(w-g)/(1+w)**10:null;
  return {rows,pv_explicit:pv,pv_terminal:tv,enterprise_value:tv===null?null:pv+tv,assumptions:d};
 }
 window.EIQ_SNAPSHOT={date:'',async api(path,body){const data=await load;this.date=data.exported_at.slice(0,10);const u=new URL(path,location.origin);if(u.pathname==='/api/companies')return data.companies;if(u.pathname==='/api/comparison')return data.comparison;if(u.pathname==='/api/overview'){const result=data.overviews[u.searchParams.get('company')];if(!result)throw Error('Company not in published snapshot');return {...result,industry:data.industry};}if(u.pathname==='/api/dcf'){const result=dcf(body),a=result.assumptions,wacc=[-2,-1,0,1,2].map(x=>a.wacc+x),growth=[-1,-.5,0,.5,1].map(x=>a.terminal+x);return {...result,sensitivity:{wacc,growth,values:wacc.map(w=>growth.map(g=>{try{return dcf({...a,wacc:w,terminal:g}).enterprise_value;}catch{return null;}}))}};}throw Error('Not available in the published snapshot');}};
 document.addEventListener('DOMContentLoaded',()=>{document.querySelector('.controls').hidden=true;document.querySelector('.deskbuttons').hidden=true;document.querySelector('.edition small').textContent='Public portfolio / saved research';});
})();
