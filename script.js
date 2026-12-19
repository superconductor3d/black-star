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



// Card: stable like Cash App. Stays centered; finger drags corners to tilt
// in 3D (rotateX/rotateY following the finger), springs back smooth on
// release. Quick flick = one controlled spin, then settles front readable.
const flip=document.getElementById('flipCard');
const flipInner=document.getElementById('flipInner');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let rotX=0, rotY=0, velX=0, velY=0, dragging=false, moved=false;
let startX=0,startY=0,startT=0,lastX=0,lastT=0,flickVel=0,suppressClick=false;
function render(){
  flipInner.style.transform='rotateX('+rotX.toFixed(2)+'deg) rotateY('+rotY.toFixed(2)+'deg)';
  flip.style.setProperty('--mx',(50+rotY*1.6)+'%');
  flip.style.setProperty('--my',(50-rotX*1.6)+'%');
}
let prevT=performance.now();
function loop(t){
  const dt=Math.min(32,t-prevT); prevT=t;
  if(!dragging && !reduced){
    // Spring back to flat front (nearest full turn), well damped = stable.
    const targetY=Math.round(rotY/360)*360;
    velY+=(-(rotY-targetY)*0.00012 - velY*0.012)*dt;
    velX+=(-rotX*0.00012 - velX*0.012)*dt;
    rotY+=velY*dt; rotX+=velX*dt;
    if(Math.abs(rotY-targetY)<0.05 && Math.abs(velY)<0.001){rotY=targetY;velY=0;}
    if(Math.abs(rotX)<0.05 && Math.abs(velX)<0.001){rotX=0;velX=0;}
    render();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop); render();
function tiltTo(e){
  const r=flip.getBoundingClientRect();
  const nx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width)*2-1));
  const ny=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height)*2-1));
  // Corner follows finger: right side toward viewer-right, etc.
  const targetY=nx*24, targetX=-ny*17;
  rotY+=(targetY-rotY)*0.35;
  rotX+=(targetX-rotX)*0.35;
  render();
}
flip.addEventListener('pointerdown',e=>{
  dragging=true; moved=false; velX=0; velY=0; flickVel=0;
  startX=lastX=e.clientX; startY=e.clientY; startT=lastT=performance.now();
  try{flip.setPointerCapture(e.pointerId);}catch(_){}
  tiltTo(e);
});
flip.addEventListener('pointermove',e=>{
  if(!dragging) return;
  const now=performance.now(), dt=Math.max(1,now-lastT);
  flickVel=(e.clientX-lastX)/dt; // px/ms
  lastX=e.clientX; lastT=now;
  if(Math.hypot(e.clientX-startX,e.clientY-startY)>6) moved=true;
  tiltTo(e);
});
function endDrag(e){
  if(!dragging) return; dragging=false; suppressClick=true;
  const quick=performance.now()-startT<400;
  if(moved && quick && Math.abs(flickVel)>0.55){
    // Controlled spin: capped velocity, spring settles it front.
    velY=Math.max(-1.15,Math.min(1.15,flickVel*0.85));
    velX=0;
  }else if(!moved){
    // Tap: one gentle flip, settles front.
    velY=0.9; velX=0;
  }
  // Otherwise spring in loop returns it flat and centered.
}
flip.addEventListener('pointerup',endDrag);
flip.addEventListener('pointercancel',()=>{dragging=false;});
flip.addEventListener('click',e=>{if(suppressClick){suppressClick=false;e.preventDefault();}});
flip.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();velY=0.9;}
  if(e.key==='ArrowLeft'){e.preventDefault();velY=-0.9;}
  if(e.key==='ArrowRight'){e.preventDefault();velY=0.9;}
});
const resetBtn=document.getElementById('resetCard');
if(resetBtn) resetBtn.addEventListener('click',()=>{velX=0;velY=0;rotX=0;rotY=Math.round(rotY/360)*360;render();});
