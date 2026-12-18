// Original illustrative traces, independent of participant data.
function drawing(type){
 const s=Math.sin,c=Math.cos;
 let body='', ink={spectrum:'#a83d16',split:'#605099',chip:'#30634f',seizure:'#2862ac'}[type];
 const path=(d,w=1,col=ink,opacity=1)=>body+='<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" opacity="'+opacity+'"/>';
 const dot=(x,y,r=2)=>body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+ink+'"/>';
 const bell=(x,m,k)=>Math.exp(-(((x-m)/k)**2));
 if(type==='split'){
  // A partition between client and server layers, drawn schematically.
  body+='<rect x="180" width="180" height="164" fill="#dcd7f6" opacity=".52"/>';
  body+='<path d="M180 0V164" stroke="#766ab2" stroke-width="1.4" stroke-dasharray="4 4"/>';
  const layers=[3,5,4,4,3,2].map((count,i)=>Array.from({length:count},(_,j)=>
   [40+54*i+(i>2?10:0),82+(j-(count-1)/2)*24]));
  layers.slice(1).forEach((layer,i)=>layer.forEach(pt=>layers[i].forEach(prev=>
   path('M'+prev+' L'+pt,i===2?1.2:.9,ink,i===2?.57:.34))));
  layers.forEach((layer,i)=>layer.forEach(([x,y])=>{
   dot(x,y,5.5);
   if(i<3)body+='<circle cx="'+x+'" cy="'+y+'" r="3.6" fill="white"/>';
  }));
 }else if(type==='spectrum'){
  // Eight illustrative spectral bands, each refracted through a prism.
  const colors=['#7046ae','#465bc6','#1787af','#218076','#659537','#db9a19','#e9711f','#cb3923'];
  for(let k=7;k>=0;k--){
   const y=18+k*18;
   path('M159 82L203 '+(64+k*5)+'L363 '+y,3,colors[k],.93);
  }
  path('M-1 82H159',3.3,'#722f14');
  body+='<path d="M182 25L120 133H244Z" fill="#ffffff" fill-opacity=".42" stroke="#8e4825" stroke-width="1.8"/>';
  path('M182 25L198 123L120 133M198 123L244 133',1.2,'#8e4825',.6);
 }else if(type==='seizure'){
  body+='<rect x="133" y="0" width="85" height="164" fill="#2862ac" opacity=".09"/>';
  for(let i=0;i<4;i++){
   let d='';
   for(let x=0;x<=360;x+=.45){
    let a=3.7+3*s(.06*x+i)**2+12*bell(x,164+i*6,29);
    let y=36+i*31+a*(.66*s(x*.36+i+.9*s(.12*x))+.26*s(x*.91+i*2)+.22*c(x*1.7+i)+.21*s(x*2.7))*1.2+2*c(x*.1+i);
    d+=(x?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
   }path(d,1.18);
  }
 }else{
  for(let side=0;side<4;side++){
   body+='<g transform="translate(180 82) rotate('+side*90+')">';
   for(let i=-4;i<=4;i++){
    const x=i*7,y=-52-(4-Math.abs(i))*6, end=x*2.3;
    path('M'+x+' -34V'+(y+7)+'L'+end+' '+(y+7-Math.abs(x)*1.3)+'v-12',1.1,ink,.8);
    path('M'+x+' -35v-8',3);dot(end,y-5-Math.abs(x)*1.3,2.4);
   }
   body+='</g>';
  }
  body+='<rect x="145" y="47" width="70" height="70" rx="6" fill="#2c5547"/><rect x="150" y="52" width="60" height="60" rx="4" stroke="#a5c8b7"/>';
  path('M158 82h9l4 -7 6 19 6 -27 5 19 4 -4h10',2,'#f2fff8');
  for(let k of [-1,1])for(let i of [-1,1]){
   body+='<g transform="translate(180 82) scale('+k+' '+i+')">';
   for(let j=0;j<4;j++){
    let x=77+j*14,y=17+j*11;
    path('M'+x+' '+y+'h32l24 24H200',1.3,ink,.75);dot(x,y,2.6);
   }
   body+='</g>';
  }
 }
 return '<svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 360 164" fill="none" stroke-linejoin="round"><defs><pattern id="'+type+'" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r=".7" fill="'+ink+'" opacity=".22"/></pattern></defs><rect width="360" height="164" fill="url(#'+type+')"/>'+body+'</svg>';
}
document.querySelectorAll('[data-plot]').forEach(el=>el.innerHTML=drawing(el.dataset.plot));

// Native details keeps the navigation available without JavaScript.
const menu=document.querySelector('details.menu');
if(menu){
 const close=()=>{menu.open=false};
 document.addEventListener('click',e=>{
  if(!menu.contains(e.target)||e.target.closest('a')) close();
 });
 document.addEventListener('focusin',e=>{if(!menu.contains(e.target)) close()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open){close();menu.querySelector('summary').focus()}
 });
 window.addEventListener('pageshow',close);
}
