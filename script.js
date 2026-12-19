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


// Card spins continuously slow; touch stops it and flips (front stays front); touch again resumes spinning
const flip=document.getElementById('flipCard');
flip.classList.add('spinning');
function toggleCardSpin(){
  if(flip.classList.contains('spinning')){
    flip.classList.remove('spinning');
    flip.classList.add('flipped');
  }else{
    flip.classList.remove('flipped');
    flip.classList.add('spinning');
  }
}
flip.addEventListener('click',toggleCardSpin);
flip.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleCardSpin();}});
