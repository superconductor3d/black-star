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
['deep_09_thermoelectric_module_sphere','Thermoelectric module sphere'],['deep_10_thermoelectric_module_closeup','Thermoelectric close-up'],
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
['04_BENEVOLENT_FUND_POLICY.pdf','Benevolent Fund Policy'],
['05_WHOLE_LIFE_AND_KEY_PERSON_OWNERSHIP_BENEFICIARY.pdf','Whole Life and Key Person'],
['06_DEATH_BENEFIT_ALLOCATION_AGREEMENT.pdf','Legacy Benefit Allocation'],
['07_PREMIUM_STEWARDSHIP_AND_POLICY_LOAN_GUARDRAILS.pdf','Premium Stewardship Guardrails'],
['08_CREDIT_AND_BORROWING_POLICY.pdf','Credit and Borrowing Policy'],
['10_PEACEFUL_USE_COVENANT.pdf','Peaceful Use Covenant'],
['11_PURCHASER_AND_PARTNER_TERMS.pdf','Purchaser and Partner Terms'],
['12_NDA_AND_COLLABORATION_AGREEMENT.pdf','NDA and Collaboration Agreement'],
['13_LEGACY_AND_SUCCESSION_CLAUSE.pdf','Legacy and Succession Clause'],
['14_SIGNING_ORDER_AND_BLANKS_CHECKLIST.pdf','Signing Order and Blanks Checklist']];
document.getElementById('legalBtns').innerHTML=legal.map(([f,t])=>
`<a class="btn" href="legal/${f}" target="_blank" rel="noopener">${t}</a>`).join('');

// Contact mailto
document.getElementById('sendBtn').onclick=()=>{
  const n=document.getElementById('cname').value,e=document.getElementById('cemail').value,
        s=document.getElementById('csubject').value||'Black Star Inquiry',
        m=document.getElementById('cmsg').value;
  location.href='mailto:superconductor3dllc@gmail.com?subject='+encodeURIComponent(s)+
    '&body='+encodeURIComponent('Name: '+n+'\nEmail: '+e+'\n\n'+m);
};




// Exact section landing under sticky header + back-to-top button
(function(){
  const header=document.querySelector('header');
  const topBtn=document.getElementById('topBtn');
  function goTo(id){
    const el=document.getElementById(id);
    if(!el)return;
    const y=el.getBoundingClientRect().top+window.scrollY-(header?header.offsetHeight+8:72);
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    history.replaceState(null,'','#'+id);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href').slice(1);
      if(id&&document.getElementById(id)){e.preventDefault();goTo(id);}
    });
  });
  window.addEventListener('scroll',()=>{
    if(topBtn)topBtn.classList.toggle('show',window.scrollY>600);
  },{passive:true});
  if(topBtn)topBtn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
})();
