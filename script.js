document.getElementById('menuBtn').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(s=>io.observe(s));

// Gallery: 20 separate realistic photos
const gallery=[
['deep_01_generator_exterior','Generator exterior'],['deep_02_pancake_closeup','Pancake coils close-up'],
['deep_03_superconducting','Superconducting sphere'],['deep_04_coil_macro','Rodin PCB coil macro'],
['deep_05_solar_sphere_angle1','Solar sphere'],['deep_06_solar_sphere_angle2','Solar sphere angle'],
['deep_07_pancake_sphere_angle1','Pancake-coil sphere'],['deep_08_pancake_sphere_angle2','Pancake-coil sphere angle'],
['deep_09_thermoelectric_spiked_sphere','Thermoelectric spiked sphere'],['deep_10_thermoelectric_spiked_closeup','Thermoelectric close-up'],
['deep_11_superconducting_sphere','Superconducting sphere'],['deep_12_superconducting_coolant_pipes','Coolant pipes'],
['deep_13_rodin_coil_angle1','Rodin PCB coil'],['deep_14_rodin_coil_macro_traces','Coil traces macro'],
['deep_15_sodium_battery_angle1','Sodium battery'],['deep_16_sodium_battery_cap_terminal','Battery cap and terminal'],
['deep_17_manufacturing_resin_printing','Resin printing'],['deep_18_manufacturing_sodium_cell_stacking','Sodium cell stacking'],
['deep_19_generator_cutaway_angle1','Generator cutaway'],['deep_20_generator_cutaway_angle2','Generator cutaway angle']];
document.getElementById('galleryGrid').innerHTML=gallery.map(([f,c])=>
`<figure><img loading="lazy" src="assets/gallery/${f}.webp" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('');

// Legal PDFs
const legal=[
['00_README_AND_MASTER_MAP.pdf','Read Me and Master Map'],
['01_JOINT_OWNERSHIP_AND_IP_ASSIGNMENT.pdf','Joint Ownership and IP Assignment'],
['02_INTER_LLC_OPERATING_AND_LICENSE_AGREEMENT.pdf','Inter-LLC Operating and License Agreement'],
['03_BLACK_DOLLAR_PROTECTION_CHARTER.pdf','Black Dollar Protection Charter'],
['04_BENEVOLENT_FUND_POLICY.pdf','Benevolent Fund Policy'],
['05_WHOLE_LIFE_AND_KEY_PERSON_OWNERSHIP_BENEFICIARY.pdf','Whole Life and Key Person'],
['06_DEATH_BENEFIT_ALLOCATION_AGREEMENT.pdf','Death Benefit Allocation'],
['07_PREMIUM_STEWARDSHIP_AND_POLICY_LOAN_GUARDRAILS.pdf','Premium Stewardship Guardrails'],
['08_CREDIT_AND_BORROWING_POLICY.pdf','Credit and Borrowing Policy'],
['09_REVENUE_ALLOCATION_AND_BLACK_DOLLAR_CIRCULATION.pdf','Revenue Allocation and Black Dollar Circulation'],
['10_PEACEFUL_USE_COVENANT.pdf','Peaceful Use Covenant'],
['11_PURCHASER_AND_PARTNER_TERMS.pdf','Purchaser and Partner Terms'],
['12_NDA_AND_COLLABORATION_AGREEMENT.pdf','NDA and Collaboration Agreement'],
['13_LEGACY_AND_SUCCESSION_CLAUSE.pdf','Legacy and Succession Clause'],
['14_SIGNING_ORDER_AND_BLANKS_CHECKLIST.pdf','Signing Order and Blanks Checklist']];
document.getElementById('legalBtns').innerHTML=legal.map(([f,t])=>
`<a class="btn" href="legal/${f}" target="_blank" rel="noopener">${t}</a>`).join('');

// Black Dollar card QR generator
function setAmt(a){
  a=Math.max(1,Math.round(+a||25));
  document.querySelectorAll('.amt').forEach(e=>e.textContent='$'+a);
  const u='https://cash.app/$jawanzaycharles/'+a;
  document.getElementById('pay').href=u;
  document.querySelectorAll('.qrimg').forEach(e=>e.src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&data='+encodeURIComponent(u));
}
document.querySelectorAll('#amtBtns button').forEach(b=>b.onclick=()=>setAmt(b.dataset.a));
document.getElementById('custom').oninput=e=>setAmt(e.target.value);
setAmt(25);

// Contact mailto
document.getElementById('sendBtn').onclick=()=>{
  const n=document.getElementById('cname').value,e=document.getElementById('cemail').value,
        s=document.getElementById('csubject').value||'Black Star Inquiry',
        m=document.getElementById('cmsg').value;
  location.href='mailto:superconductor3dllc@gmail.com?subject='+encodeURIComponent(s)+
    '&body='+encodeURIComponent('Name: '+n+'\nEmail: '+e+'\n\n'+m);
};


// Card: drag moves whole card around its section, quick horizontal flick
// free-spins with momentum, tap stops + flips, double-tap/button resets.
const flip=document.getElementById('flipCard');
const flipInner=document.getElementById('flipInner');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let angle=0, spinning=!reduced, dragging=false, momentum=0, snapAnim=null;
let tx=0, ty=0, startX=0, startY=0, startTx=0, startTy=0, startT=0;
let moved=false, suppressClick=false, samples=[], lastTap=0;
function render(){ flipInner.style.transform='rotateY('+angle+'deg)'; }
function renderPos(){ flip.style.setProperty('--tx',tx+'px'); flip.style.setProperty('--ty',ty+'px'); }
function clampPos(){
  const sec=document.getElementById('card');
  const maxX=Math.max(0,(sec.clientWidth-flip.offsetWidth)/2+40);
  tx=Math.max(-maxX,Math.min(maxX,tx));
  ty=Math.max(-60,Math.min(140,ty));
}
function snapTo(target,dur){
  cancelAnimationFrame(snapAnim);
  const from=angle, t0=performance.now();
  const step=t=>{
    const p=Math.min(1,(t-t0)/(dur||650)), e=1-Math.pow(1-p,3);
    angle=from+(target-from)*e; render();
    if(p<1) snapAnim=requestAnimationFrame(step);
  };
  snapAnim=requestAnimationFrame(step);
}
function nearestFace(a){ return Math.round(a/180)*180; }
function resetCard(){
  flip.classList.add('resetting'); tx=0; ty=0; renderPos();
  setTimeout(()=>flip.classList.remove('resetting'),480);
}
document.getElementById('resetCard').addEventListener('click',resetCard);
let prevT=performance.now();
function loop(t){
  const dt=Math.min(50,t-prevT); prevT=t;
  if(spinning && !dragging){ angle+=40*dt/1000; render(); }
  else if(momentum && !dragging){
    angle+=momentum*dt; momentum*=Math.pow(0.965,dt/16.7); render();
    if(Math.abs(momentum)<0.015){ momentum=0; snapTo(nearestFace(angle),550); }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop); render(); renderPos();
function toggleCardSpin(){
  if(spinning){ spinning=false; momentum=0; snapTo(nearestFace(angle+180),900); }
  else { cancelAnimationFrame(snapAnim); spinning=true; }
}
flip.addEventListener('pointerdown',e=>{
  dragging=true; moved=false; momentum=0;
  cancelAnimationFrame(snapAnim);
  flip.classList.remove('resetting');
  startX=e.clientX; startY=e.clientY; startTx=tx; startTy=ty; startT=performance.now();
  samples=[{x:e.clientX,y:e.clientY,t:startT}];
  try{ flip.setPointerCapture(e.pointerId); }catch(_){}
});
flip.addEventListener('pointermove',e=>{
  if(!dragging) return;
  const dx=e.clientX-startX, dy=e.clientY-startY, now=performance.now();
  if(Math.hypot(dx,dy)>5) moved=true;
  if(moved){
    tx=startTx+dx; ty=startTy+dy; clampPos(); renderPos();
    samples.push({x:e.clientX,y:e.clientY,t:now});
    samples=samples.filter(p=>now-p.t<=120);
  }
});
function endDrag(e){
  if(!dragging) return; dragging=false;
  suppressClick=true;
  if(moved){
    const now=performance.now(), first=samples[0]||{x:startX,y:startY,t:startT};
    const span=Math.max(1,now-first.t);
    const vx=(e.clientX-first.x)/span, vy=(e.clientY-first.y)/span; // px/ms
    const quick=now-startT<350;
    // Quick sideways flick = free spin with momentum, not a move.
    if(quick && Math.abs(vx)>0.45 && Math.abs(vx)>Math.abs(vy)*1.4){
      spinning=false;
      momentum=Math.max(-2.4,Math.min(2.4,vx*1.15));
      if(Math.abs(momentum)<0.55) momentum=0.55*Math.sign(vx);
    }
    // Otherwise it was a drag: card stays where it was moved.
  }else{
    const now=Date.now();
    if(now-lastTap<350){ lastTap=0; resetCard(); }
    else { lastTap=now; toggleCardSpin(); }
  }
}
flip.addEventListener('pointerup',endDrag);
flip.addEventListener('pointercancel',()=>{dragging=false;});
flip.addEventListener('dblclick',e=>{e.preventDefault();resetCard();});
flip.addEventListener('click',e=>{ if(suppressClick){suppressClick=false;e.preventDefault();} });
flip.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleCardSpin();}
  if(e.key==='0'||e.key==='Home'){e.preventDefault();resetCard();}
});
