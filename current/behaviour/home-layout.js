(() => {
  'use strict';
  const categories=[
    ['wounds','Cuts & wounds','Dressings, gauze & wound protection','wounds'],
    ['breathing','Breathing & oxygen','Respiratory equipment & supplies','breathing'],
    ['vitals','Vitals & assessment','Monitoring & diagnostic essentials','vitals-assessment-exact'],
    ['infection','Infection control','PPE, hygiene & disinfection','infection'],
    ['emergency','Emergency & response','Readiness & urgent care','emergency'],
    ['equipment','Equipment & mobility','Furniture, movement & support','equipment']
  ];
  const escape=value=>String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const offers=[
    ['First-aid stations & refills','Equip the point of care. Replace only what it needs.','Modular cabinets, first-aid kits and refill packs matched to the setting. Replenish used or expiring items across shared areas, workplaces and trips.'],
    ['AEDs & replacement essentials','The device, the right accessories and a plan for replacement.','AED supply, model-compatible pads and batteries, with expiry-based replacement planning. Manufacturer-authorised servicing can be arranged where required.'],
    ['Preventive equipment maintenance','Scheduled care for the equipment your team relies on.','Inspections, servicing and service records through appropriately qualified providers. Equipment coverage and the maintenance schedule are agreed for each site.'],
    ['Clinic setup & commissioning','Furniture, equipment and opening supplies, planned together.','For new clinics, expansions and refurbishments. We bring furniture, diagnostic and emergency equipment, and consumables into one supply scope, with installation and handover needs agreed.'],
    ['Everyday clinic supplies','Keep the items you use most ready to hand.','Dressings, gloves, sterile saline and examination supplies in the packs and quantities your team uses. Send individual requirements or a regular replenishment list.']
  ];
  const offerExamples=[
    {title:'First-aid essentials',skus:['PSC-FAK-001','PSC-WND-002','PSC-WND-004'],route:'catalogue/wounds'},
    {title:'AED accessories',skus:['INST-0114','INST-0116','INST-0117'],route:'catalogue/emergency',note:'Accessories are model-specific. Compatibility with your AED is confirmed before quotation.'},
    {title:'Equipment we can discuss supporting',skus:['PSC-DIA-003','PSC-DIA-002','PSC-DIA-001'],route:'catalogue/vitals',note:'Equipment examples only. Maintenance coverage is agreed by make, model and condition.'},
    {title:'A starting point for your clinic',skus:['INST-0002','PSC-DIA-003','PSC-DIA-001'],route:'ready-baskets'},
    {title:'Everyday supply examples',skus:['PSC-PPE-001','PSC-WND-001','PSC-BAS-003'],route:'catalogue/dha-consumables'}
  ];
  function offerProductPanel(index){
    const example=offerExamples[index]||offerExamples[0],stock=window.PS_CATALOGUE_STOCK;
    const examples=example.skus.map(sku=>(window.PSC_DATA?.products||[]).find(p=>p.pscSku===sku)).filter(p=>{
      if(!p||p.catalogueVisible===false||stock?.forProduct(p)?.catalogue_visible===false||stock?.publicVisible(p)===false||!stock?.realPhoto(p))return false;
      return !!window.PSC_IMAGE_POLICY?.resolve(p.currentImageUrl||'');
    });
    return `<div class="psOfferProductsHead"><h3>${escape(example.title)}</h3><a class="psOfferSeeMore" href="#${escape(example.route)}" aria-label="See more — ${escape(example.title)}">See more</a></div><div class="psOfferProductsGrid">${examples.map(p=>{const name=p.name||p.catalogueDisplayName,photo=window.PSC_IMAGE_POLICY.resolve(p.currentImageUrl);return `<article class="psOfferProductCard"><button type="button" data-offer-product="${escape(p.pscSku)}" aria-label="View ${escape(name)} details"><span class="psOfferProductPhoto"><img src="${escape(photo)}" alt="${escape(p.imageReferenceLabel||name)}" loading="lazy" decoding="async"></span><span class="psOfferProductInfo"><strong>${escape(name)}</strong><span>${escape(p.pack||p.cataloguePack||'Pack to confirm')}</span><span class="psOfferProductDetailLink">View details</span></span></button></article>`;}).join('')}</div><p class="psOfferProductNote">${escape(example.note||'Product examples. Exact specification and current availability are confirmed in your quotation.')}</p>`;
  }
  function placeOfferProducts(section){
    const panel=section.querySelector('.psOfferProducts'),active=section.querySelector('.psOfferItem[open]');
    const parent=matchMedia('(max-width:700px)').matches&&active?active.querySelector('.psOfferDetail'):section.querySelector('.psOfferBody');
    if(panel&&parent&&panel.parentElement!==parent)parent.append(panel);
  }
  function offerSection(){
    return `<section class="psHomeOffers psPageWidth" id="what-we-offer" aria-labelledby="psOfferTitle"><header class="psOfferIntro"><h2 id="psOfferTitle">What we offer</h2><p>From opening a clinic to keeping it supplied. <br>Explore the products and support your site may need.</p></header><div class="psOfferBody"><div class="psOfferList" aria-label="Our supply and support services">${offers.map(([title,teaser,copy],i)=>`<details class="psOfferItem" data-native-disclosure data-offer-index="${i}" name="psc-offerings" ${i===0?'open':''}><summary><span class="psOfferSummary"><span class="psOfferName">${escape(title)}</span><span class="psOfferTeaser">${escape(teaser)}</span></span><span class="psOfferToggle" aria-hidden="true"></span></summary><div class="psOfferDetail"><p>${escape(copy)}</p></div></details>`).join('')}<a class="psOfferProcessLink" href="#our-model">How we bring it together</a></div><div class="psOfferProducts" aria-label="Product examples for the selected service" aria-live="polite" aria-atomic="false">${offerProductPanel(0)}</div></div><div class="psOfferEnquiry"><p>Tell us what your site needs.<span>One item, a refill list or a complete clinic.</span></p><a class="button" href="#contact">Discuss your requirements</a></div></section>`;
  }
  function workshop(){
    const slugs=['which-glove-should-i-actually-wear','oxygen-cylinder-is-not-an-oxygen-system','aed-has-expiring-parts-too'];
    const guides=slugs.map(slug=>(window.PSC_WORKSHOP||[]).find(g=>g.slug===slug&&g.status==='published')).filter(Boolean);
    if(!guides.length)return '';
    return `<section class="psHomeWorkshop psPageWidth" aria-labelledby="psWorkshopTitle"><div class="psSectionHeading"><div><h2 id="psWorkshopTitle">The Workshop</h2><p>Practical guidance on products, specifications and the details that keep your clinic ready.</p></div><button class="psTextLink" data-go="workshop">Explore The Workshop</button></div><div class="psHomeGuideGrid">${guides.map(g=>`<article><button class="psHomeGuide" data-go="workshop/${escape(g.slug)}"><img src="/assets/workshop/${escape(g.slug)}.webp" width="1800" height="960" loading="lazy" decoding="async" alt=""><span><h3>${escape(g.title)}</h3><p>${escape(g.excerpt)}</p></span></button></article>`).join('')}</div></section>`;
  }
  function heroProducts(){
    // Category examples only: these photographs do not establish an exact offer or approval.
    return [
      ['dha-medicines','Medicines','/assets/products/dha-2026-10/psc-sc-d07.png','Sodium chloride ampoules and carton — medicines category example'],
      ['dha-equipment','Clinical equipment','/assets/products/pulse-oximeter-clean.png','Fingertip pulse oximeter — equipment category example'],
      ['dha-consumables','Everyday consumables','/assets/products/verified-20261019/b9747c9c8b117df78832.png','Examination gloves — consumables category example']
    ].map(([category,label,src,alt],i)=>`<button class="skyHeroProduct skyHeroProduct${i+1}" data-go="catalogue/${category}" aria-label="Browse ${label}"><span class="skyHeroSubject"><img src="${src}" alt="${alt}" decoding="async"></span></button>`).join('');
  }
  function markup(){return `<div class="psExperience psHome">
    <section class="skyHero" aria-labelledby="psHomeTitle">
      <div class="skyHeroCopy"><h1 id="psHomeTitle">From requirement<br>to replenishment.</h1><p>Healthcare supplies for institutions. Find the right products, build one request and keep every order connected.</p>
      <section class="psHomeFind" aria-label="Find products or send a requirement"><form class="psHomeSearch" data-ps-command-form role="search"><label class="srOnly" for="psHomeCommand">Search the institutional catalogue</label><span aria-hidden="true">⌕</span><input id="psHomeCommand" type="search" data-cat-q aria-label="Search catalogue" placeholder="What does your clinic need?" autocomplete="off" maxlength="400"><button class="button dark" type="submit">Search</button></form><div class="psHeroSecondary"><button class="button outline" data-go="catalogue">Browse the catalogue</button><button class="psTextLink" data-go="start">Send your requirement</button></div></section>
      </div><div class="skyProductStage" aria-label="Explore catalogue products">${heroProducts()}<span class="skyStageCaption">Everyday essentials. One accountable partner.</span></div>
    </section>
    <section class="psHomeCategories psPageWidth" aria-labelledby="psClinicalTitle"><div class="psSectionHeading"><div><h2 id="psClinicalTitle">Find your clinical area.</h2></div><button class="psTextLink" data-go="catalogue">Explore the catalogue</button></div><div class="psClinicalGrid">${categories.map(([id,name,copy,image])=>`<button class="psClinicalTile" data-go="catalogue/${id}"><img src="/assets/clinical-icons/${image}.png" alt="" loading="lazy"><span><h3>${name}</h3><small>${copy}</small></span></button>`).join('')}</div></section>
    ${offerSection()}
    ${workshop()}
    <section class="psHomeReturn psPageWidth" aria-label="Returning customers"><div><h2>Welcome back to simpler purchasing.</h2><p>Requests, documents and previously supplied items, together in your account.</p></div><div><button class="button dark" data-go="portal/dashboard">Open my account</button><button class="psTextLink" data-go="portal/replenish">Repeat a previous order</button></div></section>
  </div>`;}
  function install(){const page=document.querySelector('main.publicLanding');if(!page||page.querySelector(':scope > .psHome'))return;const header=page.querySelector(':scope > .publicHeader'),footer=page.querySelector(':scope > .publicFooter');if(!header||!footer)return;[...page.children].forEach(el=>{if(el!==header&&el!==footer)el.remove();});footer.insertAdjacentHTML('beforebegin',markup());page.dataset.psExperience='1';
    const section=page.querySelector('.psHomeOffers');
    placeOfferProducts(section);
    section.addEventListener('toggle',event=>{const detail=event.target;if(!detail.matches('.psOfferItem[open]'))return;section.querySelector('.psOfferProducts').innerHTML=offerProductPanel(Number(detail.dataset.offerIndex));placeOfferProducts(section);},true);
    section.addEventListener('click',event=>{const button=event.target.closest('[data-offer-product]');if(!button)return;event.preventDefault();window.PSC_OPEN_PUBLIC_PRODUCT?.(button.dataset.offerProduct);});
  }
  window.addEventListener('resize',()=>{const section=document.querySelector('.psHomeOffers');if(section)placeOfferProducts(section);});
  let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;install();});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});else schedule();
  window.PSC_ENHANCEMENTS.createObserver(schedule).observe(document.getElementById('app'),{childList:true,subtree:true});window.addEventListener('hashchange',schedule);
})();
