/* ========================================================
   SHARED DATA
======================================================== */
const RATE = 0.12; // assumed annual return, illustrative

function monthlySIP(fv, years, rate){
  const i = rate/12;
  const n = years*12;
  if(n<=0) return 0;
  const factor = (((Math.pow(1+i,n))-1)/i)*(1+i);
  return fv/factor;
}
function inr(n){
  n = Math.round(n);
  return '₹' + n.toLocaleString('en-IN');
}
function allocationFor(years){
  if(years < 3) return [{l:'Debt / Liquid Funds',v:60},{l:'Gold',v:20},{l:'Equity Mutual Funds',v:20}];
  if(years <= 7) return [{l:'Equity Mutual Funds',v:50},{l:'Debt Funds',v:30},{l:'Gold',v:20}];
  return [{l:'Stocks & Equity Funds',v:65},{l:'Mutual Funds',v:25},{l:'Gold',v:10}];
}

function openModal(title, body, tags){
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').textContent = body;
  const tagWrap = document.getElementById('modalTags');
  tagWrap.innerHTML = '';
  (tags||[]).forEach(t=>{
    const s = document.createElement('span');
    s.className='co-tag'; s.textContent=t;
    tagWrap.appendChild(s);
  });
  document.getElementById('modalBackdrop').classList.add('show');
}
document.getElementById('modalClose').addEventListener('click',()=>document.getElementById('modalBackdrop').classList.remove('show'));
document.getElementById('modalBackdrop').addEventListener('click',e=>{
  if(e.target.id==='modalBackdrop') e.target.classList.remove('show');
});

const ROUTE_INFO = {
  'Mutual Funds': {body:"Pooled funds run by professional managers, spread across many companies. A common way to start investing in equity or debt without picking individual stocks.", tags:['Equity MF','Debt MF','Hybrid MF','ELSS (tax-saving)']},
  'Stocks': {body:"Buying a stock makes you a part-owner of that company. Higher potential reward, higher volatility — best suited to money you won't need for several years.", tags:['Direct Equity','Index Funds','Blue-chip stocks']},
  'Gold': {body:"Digital Gold, Gold ETFs and Gold Mutual Funds all give you gold's price movement without locker keys or making charges.", tags:['Gold ETFs','Gold Mutual Funds','Digital Gold']},
  'Goal Portfolio': {body:"A goal portfolio blends equity, debt and gold in a ratio that matches how many years you have — more growth-focused for long goals, more stable for near-term ones.", tags:['Equity','Debt','Gold']},
  'Consumer Stocks': {body:"Publicly listed companies behind everyday brands you already shop from — FMCG, retail, beauty and fashion majors.", tags:['FMCG','Retail','Beauty & Personal Care']},
  'ETFs': {body:"Exchange-Traded Funds trade like a stock but hold a basket of assets — a low-cost way to get broad exposure in one purchase.", tags:['Index ETFs','Sector ETFs','Gold ETFs']},
  'Commodities': {body:"Raw materials like gold and silver, tradeable through ETFs, bonds or futures — used mainly for diversification, not core growth.", tags:['Gold','Silver','Commodity ETFs']}
};
const ROUTE_LABELS = {
  'Goal Portfolio': 'Equity & Stock Market',
};
function routeButtonsHTML(names, targetId){
  return names.map(n=>`<button class="btn ${n==='Stocks'||n==='Consumer Stocks'?'btn-primary':'btn-gold'}" onclick='window.__route(${JSON.stringify(n)})'>Explore ${ROUTE_LABELS[n]||n} →</button>`).join('');
}
window.__route = function(name){
  if(name === 'Gold'){ openGoldModal(); return; }
  if(name === 'Silver'){ openSilverModal(); return; }
  if(name === 'Diamond'){ openDiamondModal(); return; }
  const info = ROUTE_INFO[name] || {body:'', tags:[]};
  openModal(name, info.body, info.tags);
};

/* ---- Immersive "Explore Gold" modal ---- */
const GOLD_OPTIONS = [
  {title:'Gold ETFs',
    body:"Units traded on the stock exchange that track the domestic price of gold. You need a demat account to buy and sell them easily, just like regular company shares."},
  {title:'Gold Mutual Funds',
    body:"Funds managed by asset companies that invest in Gold ETFs on your behalf. Great for setting up small, regular monthly investments (SIPs) without needing a trading account."},
  {title:'Digital Gold',
    body:"Offered by various apps and platforms, letting you buy tiny fractions of 24K gold that stay stored in insured vaults — start with as little as ₹1."},
  {title:'Electronic Gold Receipts (EGRs)',
    body:"Electronic units traded on stock exchanges representing physical gold, with the option to convert them back into real gold whenever you like."},
];

function openGoldModal(){
  const list = document.getElementById('goldModalList');
  list.innerHTML = GOLD_OPTIONS.map((g,i)=>`
    <div class="gold-option" style="animation-delay:${(i*0.07).toFixed(2)}s">
      <div class="gold-option-text">
        <div class="gold-option-title">${g.title}</div>
        <div class="gold-option-body">${g.body}</div>
      </div>
    </div>
  `).join('');
  document.getElementById('goldModalBackdrop').classList.add('show');
}
document.getElementById('goldModalClose').addEventListener('click',()=>document.getElementById('goldModalBackdrop').classList.remove('show'));
document.getElementById('goldModalBackdrop').addEventListener('click',e=>{
  if(e.target.id==='goldModalBackdrop') e.target.classList.remove('show');
});

/* ---- Immersive "Explore Silver" modal ---- */
const SILVER_OPTIONS = [
  {title:'Silver Exchange-Traded Funds (ETFs)', points:[
    'Traded like stocks on the NSE and BSE during market hours.',
    'Each unit represents high-purity physical silver (99.9%) stored in secure vaults by a custodian.',
    'Requires an active demat and trading account.'
  ]},
  {title:'Silver Fund of Funds (FoFs)', points:[
    'Mutual funds that invest directly in Silver ETFs.',
    'Allows you to set up regular Systematic Investment Plans (SIPs) without needing a demat account.'
  ]},
  {title:'Silver Futures Contracts', points:[
    'Traded on the Multi Commodity Exchange (MCX).',
    'High-risk, leveraged contracts where you bet on the future price movement of silver.',
    'Suited for active, experienced commodity traders rather than long-term buy-and-hold investors.'
  ]},
  {title:'Silver Mining & Producer Stocks', points:[
    'Buying shares of domestic companies that extract silver or produce it as a byproduct, such as Hindustan Zinc or Vedanta Limited.',
    'Gives indirect business exposure to metal pricing and company performance.'
  ]},
];

function openSilverModal(){
  const list = document.getElementById('silverModalList');
  list.innerHTML = SILVER_OPTIONS.map((s,i)=>`
    <div class="gold-option" style="animation-delay:${(i*0.07).toFixed(2)}s">
      <div class="gold-option-text">
        <div class="gold-option-title">${s.title}</div>
        <ul class="gold-option-subpoints">${s.points.map(p=>`<li>${p}</li>`).join('')}</ul>
      </div>
    </div>
  `).join('');
  document.getElementById('silverModalBackdrop').classList.add('show');
}
document.getElementById('silverModalClose').addEventListener('click',()=>document.getElementById('silverModalBackdrop').classList.remove('show'));
document.getElementById('silverModalBackdrop').addEventListener('click',e=>{
  if(e.target.id==='silverModalBackdrop') e.target.classList.remove('show');
});

/* ---- Immersive "Explore Diamond" modal ---- */
const DIAMOND_OPTIONS = [
  {title:'Equity and Company Stocks', points:[
    '<b>Jewelry Retailers:</b> Invest in major consumer brands with heavy diamond segments like Titan Company or Kalyan Jewellers.',
    '<b>Processing &amp; Exports:</b> Buy shares of B2B diamond processing and lab-grown manufacturing firms like Goldiam International or Asian Star Company.'
  ]},
];

function openDiamondModal(){
  const list = document.getElementById('diamondModalList');
  list.innerHTML = DIAMOND_OPTIONS.map((d,i)=>`
    <div class="gold-option" style="animation-delay:${(i*0.07).toFixed(2)}s">
      <div class="gold-option-text">
        <div class="gold-option-title">${d.title}</div>
        <ul class="gold-option-subpoints">${d.points.map(p=>`<li>${p}</li>`).join('')}</ul>
      </div>
    </div>
  `).join('');
  document.getElementById('diamondModalBackdrop').classList.add('show');
}
document.getElementById('diamondModalClose').addEventListener('click',()=>document.getElementById('diamondModalBackdrop').classList.remove('show'));
document.getElementById('diamondModalBackdrop').addEventListener('click',e=>{
  if(e.target.id==='diamondModalBackdrop') e.target.classList.remove('show');
});

/* ========================================================
   2. JEWELLERY BOX
======================================================== */
const JEWELS = [
  {

    name:'Gold Necklace', mapsTo:'Gold Investing',
    img:'jewel-gold.jpg',
    budget:100000,
    left:{title:'Jewellery', points:['12–25% making charges, non-refundable','3% GST on purchase','Resale value often below market price','Storage & insurance to worry about']},
    right:{title:'Investment Exposure to Gold', points:['Near-zero making charges','Buy in fractions — start from as little as ₹1','24K purity, insured & vaulted on your behalf','Fully liquid, sellable on exchange anytime','No locker needed — held entirely digitally']},
    routes:['Gold']
  },
  {
    name:'Silver Jewellery', mapsTo:'Silver Investing',
    img:'jewel-silver.jpg',
    budget:50000,
    left:{title:'Jewellery', points:['High making charges relative to metal value','Tarnishes, needs upkeep','Illiquid — hard to sell at fair price','Purely aesthetic return']},
    right:{title:'Investment Exposure to Silver', points:['Silver ETFs track spot price directly','Traded on exchange like a stock','No storage or purity concerns','Used in industry too — solar, electronics demand']},
    routes:['Silver']
  },
  {
    name:'Diamond Jewellery', mapsTo:'Luxury / Consumer Industry',
    img:'jewel-diamond.jpg',
    budget:150000,
    left:{title:'Jewellery', points:['Value driven by cut, clarity, brand — hard to price','Resale typically well below retail','No income or yield while you own it','Emotional, not financial, asset']},
    right:{title:'The Businesses Behind It', points:['Listed jewellery & luxury retail companies','Revenue from design, retail margin, branding','You can own a slice of the business, not just the stone','Dividends possible, unlike a diamond in a locker']},
    routes:['Diamond']
  },
];

const jewelPicker = document.getElementById('jewelPicker');
JEWELS.forEach((j,idx)=>{
  const el = document.createElement('button');
  el.className='jewel-item';
  el.innerHTML = `<img class="jewel-photo" src="${j.img}" alt="${j.name}"><div class="name">${j.name}</div><div class="maps-to">→ ${j.mapsTo}</div>`;
  el.addEventListener('click',()=>selectJewel(idx));
  jewelPicker.appendChild(el);
});

function selectJewel(idx){
  [...jewelPicker.children].forEach((c,i)=>c.classList.toggle('active', i===idx));
  const j = JEWELS[idx];
  const panel = document.getElementById('jewelPanel');
  panel.classList.add('show');
  document.getElementById('jewelBudgetLabel').textContent = `₹${j.budget.toLocaleString('en-IN')} TO SPEND ON ${j.name.toUpperCase()}`;
  document.getElementById('jewelBudgetAmount').textContent = inr(j.budget);
  document.getElementById('jewelLeft').innerHTML = `<h4>${j.left.title}</h4><ul>${j.left.points.map(p=>`<li>${p}</li>`).join('')}</ul>`;
  document.getElementById('jewelRight').innerHTML = `<h4>${j.right.title}</h4><ul>${j.right.points.map(p=>`<li>${p}</li>`).join('')}</ul>`;
  document.getElementById('jewelCta').innerHTML = routeButtonsHTML(j.routes);
}

/* ========================================================
   3. SHOPPING STREET
======================================================== */
const STORES = [
  {title:'Beauty Store', category:'Beauty & Personal Care', img:'beauty.jpg',
    pairs:[
      {brand:'Nykaa',stock:'FSN E-Commerce Ventures',domain:'nykaa.com'},
      {brand:'Lakmé',stock:'Hindustan Unilever',domain:'lakmeindia.com'},
      {brand:'Mamaearth',stock:'Honasa Consumer',domain:'mamaearth.in'},
      {brand:'Lotus',stock:'Marico',domain:'lotusherbals.com'},
      {brand:'Colorbar',stock:'Godrej Consumer Products',domain:'colorbarcosmetics.com'},
      {brand:'VLCC',stock:'Dabur India',domain:'vlccwellness.com'},
      {brand:'Biotique',stock:'Colgate-Palmolive India',domain:'biotique.com'},
    ]},
  {title:'Fashion Store', category:'Retail & Textiles', img:'fashion.jpg',
    pairs:[
      {brand:'Zara',stock:'Trent Ltd',domain:'zara.com'},
      {brand:'H&M',stock:'KPR Mill',domain:'hm.com'},
      {brand:'Manyavar',stock:'Vedant Fashions',domain:'manyavar.com'},
      {brand:'Biba',stock:'Arvind Ltd',domain:'biba.in'},
      {brand:'Pantaloons',stock:'Aditya Birla Fashion & Retail',domain:'pantaloons.com'},
      {brand:'Louis Philippe',stock:'Aditya Birla Fashion & Retail',domain:'louisphilippe.com'},
      {brand:'Allen Solly',stock:'Aditya Birla Fashion & Retail',domain:'allensolly.com'},
    ]},
  {title:'Jewellery Store', category:'Gold & Jewellery Businesses', img:'jewellery.jpg',
    pairs:[
      {brand:'Tanishq',stock:'Titan Company',domain:'tanishq.co.in'},
      {brand:'Malabar',stock:'Thangamayil Jewellery',domain:'malabargoldanddiamonds.com'},
      {brand:'Kalyan',stock:'Kalyan Jewellers',domain:'kalyanjewellers.net'},
      {brand:'Senco',stock:'Senco Gold',domain:'sencogoldanddiamonds.com'},
      {brand:'Tribhovandas Bhimji Zaveri',stock:'TBZ Ltd',domain:'tbztheoriginal.com'},
    ]},
  {title:'Coffee / Food', category:'FMCG & Consumer', img:'coffee.jpg',
    pairs:[
      {brand:'Starbucks',stock:'Tata Consumer Products',domain:'starbucks.in'},
      {brand:'Café Coffee Day',stock:'Coffee Day Enterprises',domain:'cafecoffeeday.com'},
      {brand:"Domino's",stock:'Jubilant FoodWorks',domain:'dominos.co.in'},
      {brand:"McDonald's",stock:'Westlife Foodworld',domain:'mcdonaldsindia.com'},
      {brand:'Britannia',stock:'Britannia Industries',domain:'britannia.co.in'},
      {brand:'Amul',stock:'Varun Beverages',domain:'amul.com'},
      {brand:'Nestlé',stock:'Nestlé India',domain:'nestle.in'},
    ]},
  {title:'Electronics Store', category:'Technology & Manufacturing', img:'electronics.jpg',
    pairs:[
      {brand:'Dixon',stock:'Dixon Technologies',domain:'dixoninfo.com'},
      {brand:'Voltas',stock:'Voltas Ltd',domain:'voltas.com'},
      {brand:'Havells',stock:'Havells India',domain:'havells.com'},
      {brand:'Apple',stock:'Kaynes Technology',domain:'apple.com'},
      {brand:'Samsung',stock:'Amber Enterprises',domain:'samsung.com'},
      {brand:'Dell',stock:'Syrma SGS',domain:'dell.com'},
      {brand:'HP',stock:'PG Electroplast',domain:'hp.com'},
    ]},
  {title:'Travel Counter', category:'Aviation & Travel', img:'travel.jpg',
    pairs:[
      {brand:'IndiGo',stock:'InterGlobe Aviation',domain:'goindigo.in'},
      {brand:'Air India',stock:'TAAL Enterprises',domain:'airindia.com'},
      {brand:'IRCTC',stock:'IRCTC',domain:'irctc.co.in'},
      {brand:'MakeMyTrip',stock:'Thomas Cook India',domain:'makemytrip.com'},
      {brand:'EaseMyTrip',stock:'Easy Trip Planners',domain:'easemytrip.com'},
      {brand:'SpiceJet',stock:'SpiceJet Ltd',domain:'spicejet.com'},
    ]},
];

const streetGrid = document.getElementById('streetGrid');
STORES.forEach((s,idx)=>{
  const card = document.createElement('div');
  card.className='store-card';
  card.innerHTML = `<div class="store-photo"><img src="${s.img}" alt="${s.title}" loading="lazy"></div>`;
  const btn = document.createElement('button');
  btn.className='btn btn-outline';
  btn.textContent = `Explore ${s.title} →`;
  btn.addEventListener('click',()=>openStoreModal(idx));
  card.appendChild(btn);
  streetGrid.appendChild(card);
});

function openStoreModal(idx){
  const s = STORES[idx];
  document.getElementById('storeModalEyebrow').textContent = s.category;
  document.getElementById('storeModalTitle').textContent = s.title;
  document.getElementById('storeModalPairs').innerHTML = s.pairs.map(p=>
    `<div class="pair-row"><img class="pair-logo" src="https://www.google.com/s2/favicons?domain=${p.domain}&sz=64" alt="${p.brand}" loading="lazy"><span class="pair-brand">${p.brand}</span><span class="pair-arrow">→</span><span class="pair-stock">${p.stock}</span></div>`
  ).join('');
  document.getElementById('storeModalBackdrop').classList.add('show');
}
document.getElementById('storeModalClose').addEventListener('click',()=>document.getElementById('storeModalBackdrop').classList.remove('show'));
document.getElementById('storeModalBackdrop').addEventListener('click',e=>{
  if(e.target.id==='storeModalBackdrop') e.target.classList.remove('show');
});

/* ========================================================
   4. DREAM LIFE PORTFOLIO
======================================================== */
const DREAMS = [
  {label:'Home', amount:3000000, years:10, img:'dream-home.jpg'},
  {label:'Car', amount:1000000, years:4, img:'dream-car.jpg'},
  {label:'Travel', amount:500000, years:3, img:'dream-travel.jpg'},
  {label:'Jewellery', amount:200000, years:2, img:'dream-jewellery.jpg'},
  {label:'Education', amount:1500000, years:6, img:'dream-education.jpg'},
  {label:'Business / Career', amount:1000000, years:5, img:'dream-business.jpg'},
];
const dreamGrid = document.getElementById('dreamGrid');
DREAMS.forEach((d,idx)=>{
  const el = document.createElement('button');
  el.className='dream-item';
  el.innerHTML = `<div class="dream-photo"><img src="${d.img}" alt="${d.label}" loading="lazy"></div><div class="label">${d.label}</div>`;
  el.addEventListener('click',()=>selectDream(idx));
  dreamGrid.appendChild(el);
});

function selectDream(idx){
  [...dreamGrid.children].forEach((c,i)=>c.classList.toggle('active', i===idx));
  const d = DREAMS[idx];
  document.getElementById('dreamPanel').classList.add('show');
  document.getElementById('dreamGoalTitle').textContent = `I WANT: ${d.label.toUpperCase()}`;
  document.getElementById('dreamAmountInput').value = d.amount;
  document.getElementById('dreamYearsInput').value = d.years;
  renderDreamCalc();
}
document.getElementById('dreamAmountInput').addEventListener('input', renderDreamCalc);
document.getElementById('dreamYearsInput').addEventListener('input', renderDreamCalc);

function renderDreamCalc(){
  const amt = parseFloat(document.getElementById('dreamAmountInput').value)||0;
  const yrs = parseFloat(document.getElementById('dreamYearsInput').value)||1;
  document.getElementById('dreamCalcGoal').textContent = inr(amt);
  document.getElementById('dreamCalcTime').textContent = `${yrs} years`;
  const sip = monthlySIP(amt, yrs, RATE);
  document.getElementById('dreamMonthly').textContent = inr(sip);
  const alloc = allocationFor(yrs);
  document.getElementById('dreamSuggestion').textContent = 'Suggested mix: ' + alloc.map(a=>`${a.l} ${a.v}%`).join(' · ');
  document.getElementById('dreamButtons').innerHTML = routeButtonsHTML(['Mutual Funds','Goal Portfolio']);
}

/* ========================================================
   5. SHOPPING CART PORTFOLIO
======================================================== */
const CART_CATEGORIES = [
  {label:'Beauty', sector:'Consumer / Beauty Industry', route:'Consumer Stocks',
    stocks:['Hindustan Unilever','FSN E-Commerce (Nykaa)','Godrej Consumer Products','Marico','Emami']},
  {label:'Fashion', sector:'Retail / Textiles', route:'Consumer Stocks',
    stocks:['Trent Ltd','Aditya Birla Fashion & Retail','Page Industries','Raymond','Vedant Fashions']},
  {label:'Electronics', sector:'Technology Manufacturing', route:'Stocks',
    stocks:['Dixon Technologies','Havells India','Voltas','Amber Enterprises','Blue Star']},
  {label:'FMCG', sector:'FMCG Companies', route:'Consumer Stocks',
    stocks:['Hindustan Unilever','ITC','Nestle India','Britannia Industries','Dabur India']},
  {label:'Jewellery', sector:'Jewellery Companies + Gold', route:'Commodities',
    stocks:['Titan Company','Kalyan Jewellers','Rajesh Exports','Senco Gold','PC Jeweller']},
  {label:'Travel', sector:'Aviation & Travel', route:'Stocks',
    stocks:['InterGlobe Aviation (IndiGo)','IRCTC','Thomas Cook India','Easy Trip Planners','SpiceJet']},
  {label:'Food & Cafés', sector:'QSR & Food Companies', route:'Consumer Stocks',
    stocks:['Jubilant FoodWorks','Devyani International','Westlife Foodworld','Sapphire Foods','Varun Beverages']},
  {label:'Home Décor', sector:'Home & Building Materials', route:'Consumer Stocks',
    stocks:['Asian Paints','Pidilite Industries','Century Plyboards','Greenpanel Industries','Cera Sanitaryware']},
];
const cartOptions = document.getElementById('cartOptions');
const selected = new Set();
CART_CATEGORIES.forEach((c,idx)=>{
  const label = document.createElement('label');
  label.className='cart-check';
  label.innerHTML = `<input type="checkbox" data-idx="${idx}"> <span>${c.label}</span>`;
  label.querySelector('input').addEventListener('change', e=>{
    label.classList.toggle('checked', e.target.checked);
    if(e.target.checked) selected.add(idx); else selected.delete(idx);
    renderCart();
  });
  cartOptions.appendChild(label);
});

function renderCart(){
  const rows = document.getElementById('cartRows');
  if(selected.size===0){
    rows.innerHTML = '<div class="cart-empty">Select a category to build your portfolio →</div>';
  } else {
    rows.innerHTML = [...selected].map(i=>{
      const c = CART_CATEGORIES[i];
      const options = c.stocks.map(s=>`<option value="${s}">${s}</option>`).join('');
      return `<div class="cart-row">
        <span class="cat-name">${c.label}</span>
        <span class="to">→ ${c.sector}</span>
        <select class="stock-select" aria-label="Top 5 ${c.label} stocks">
          <option value="" disabled selected>Top 5 stocks (India)</option>
          ${options}
        </select>
      </div>`;
    }).join('');
  }
  renderSpend();
}
document.getElementById('cartSpendInput').addEventListener('input', renderSpend);
function renderSpend(){
  const spend = parseFloat(document.getElementById('cartSpendInput').value)||0;
  const box = document.getElementById('cartSpendResult');
  if(spend<=0 || selected.size===0){ box.innerHTML=''; return; }
  const tenPct = spend*0.1;
  box.innerHTML = `<div class="spend-line">You spent <b>${inr(spend)}</b> on these categories last month.</div>
    <div class="spend-line">What if <b>${inr(tenPct)}</b> (10%) went toward your goals instead?</div>
    <div style="margin-top:16px;"><button class="btn btn-gold" onclick='window.__route("Goal Portfolio")'>Invest My 10% →</button></div>`;
}

/* ========================================================
   6. CLOSET TO CAPITAL (SIGNATURE)
======================================================== */
const CLOSET_ITEMS = [
  {name:'Gold Ring', maps:'Gold / Commodities', img:'gold-ring.jpg',
    tagline:'Your ring finger has a portfolio on it.',
    body:'Gold jewellery ties up money in metal plus making charges. Digital gold and Gold ETFs give the same price exposure — fully liquid, no locker required.',
    tags:['Digital Gold','Gold ETFs'], routes:['Gold'],
    groups:[
      {industry:'Gems & Jewellery Retail / Luxury Retail', companies:['Titan','Kalyan Jewellers','Senco Gold','PC Jeweller']},
      {industry:'Bullion & Precious Metals', companies:['Rajesh Exports']},
      {industry:'Banking (Gold Loans)', companies:['Muthoot Finance','Manappuram Finance']},
    ]},
  {name:'Handbag', maps:'Consumer / Luxury Stocks', img:'handbag.jpg',
    tagline:'Carry the brand. Consider owning it.',
    body:'The retail and luxury companies behind the bags you buy are listed on Indian and global exchanges — with real revenue from the margin on every sale.',
    tags:['Retail','Luxury Consumer'], routes:['Consumer Stocks'],
    groups:[
      {industry:'Leather & Footwear', companies:['Bata India','Metro Brands','Relaxo']},
      {industry:'Retail & Luxury Goods', companies:['Aditya Birla Fashion','Trent']},
      {industry:'Textiles', companies:['Page Industries']},
      {industry:'Travel Goods (crossover)', companies:['Safari Industries']},
    ]},
  {name:'Cosmetics', maps:'Beauty / FMCG Stocks', img:'cosmetics.jpg',
    tagline:'Your makeup shelf has an investment story.',
    body:'Discover the companies, industries and economics behind the beauty products you buy every month — from FMCG majors to fast-growing beauty retailers.',
    tags:['FMCG','Beauty & Personal Care'], routes:['Consumer Stocks'],
    groups:[
      {industry:'FMCG & Personal Care', companies:['Hindustan Unilever','Dabur','Emami','Godrej Consumer','Marico','Colgate-Palmolive India']},
      {industry:'Retail / E-commerce', companies:['Nykaa (FSN E-Commerce)']},
    ]},
  {name:'Dress', maps:'Textile / Retail Stocks', img:'dress.jpg',
    tagline:'The fabric of the fashion industry.',
    body:'Apparel brands sit on top of listed textile manufacturers and retail chains — from sourcing fabric to selling it on the rail.',
    tags:['Textiles','Apparel Retail'], routes:['Consumer Stocks'],
    groups:[
      {industry:'Textile, Cotton & Synthetic Fibres', companies:['Arvind Ltd','Raymond','Vardhman Textiles','KPR Mill','Page Industries']},
      {industry:'Retail & Fashion Brands', companies:['Trent','Aditya Birla Fashion']},
    ]},
  {name:'Smartphone', maps:'Technology / Electronics Stocks', img:'smartphone.jpg',
    tagline:'The device in your hand, the industry in your portfolio.',
    body:'Component makers, contract manufacturers and electronics retailers form a whole investable ecosystem behind every phone upgrade.',
    tags:['Electronics Manufacturing','Technology'], routes:['Stocks'],
    groups:[
      {industry:'EMS & Semiconductors', companies:['Dixon Technologies','Kaynes Technology','Syrma SGS','Amber Enterprises']},
      {industry:'Software & Design Services', companies:['Tata Elxsi']},
      {industry:'Telecom & Internet Services', companies:['Bharti Airtel','Reliance Industries (Jio)']},
    ]},
  {name:'Suitcase', maps:'Travel / Aviation Stocks', img:'suitcase.jpg',
    tagline:'Pack for the trip. Track the industry.',
    body:'Airlines, travel platforms and hospitality companies move with the same wanderlust that fills your suitcase.',
    tags:['Aviation','Travel Platforms'], routes:['Stocks'],
    groups:[
      {industry:'Luggage Manufacturing (Plastics/Retail)', companies:['VIP Industries','Safari Industries']},
      {industry:'Aviation & Travel Platforms', companies:['InterGlobe Aviation (IndiGo)','EaseMyTrip','Thomas Cook India']},
      {industry:'Hospitality', companies:['Indian Hotels']},
    ]},
  {name:'Home Key', maps:'Real Estate / REITs', img:'home-key.jpg',
    tagline:"You don't need to buy a building to own real estate.",
    body:'Real Estate Investment Trusts (REITs) let you hold a slice of rent-generating commercial property — without a home loan.',
    tags:['REITs','Real Estate Education'], routes:['ETFs'],
    groups:[
      {industry:'Real Estate & Construction', companies:['DLF','Godrej Properties','Oberoi Realty','Prestige Estates']},
      {industry:'Cement & Building Materials', companies:['Ultratech Cement','Asian Paints']},
      {industry:'Home Loans', companies:['HDFC Bank']},
    ]},
  {name:'Credit Card', maps:'Credit & Card Comparison', img:'credit-card.jpg',
    tagline:'Know the cost of convenience.',
    body:'Understanding interest rates, reward structures and repayment cycles is its own financial skill — before it becomes a debt to manage.',
    tags:['Interest Rates','Rewards','Repayment Cycles'], routes:['Mutual Funds'],
    groups:[
      {industry:'Banks / Payment Networks / Digital Payments', companies:['HDFC Bank','ICICI Bank','Axis Bank','IndusInd Bank','Kotak Mahindra Bank']},
      {industry:'NBFCs & Consumer Lending', companies:['SBI Cards','Bajaj Finance']},
    ]},
];
const wardrobe = document.getElementById('wardrobe');
CLOSET_ITEMS.forEach((item,idx)=>{
  const cubby = document.createElement('div');
  cubby.className='cubby';
  cubby.innerHTML = `
    <div class="cubby-inner">
      <div class="cubby-face cubby-front">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="obj-name">${item.name}</div>
      </div>
      <div class="cubby-face cubby-back">
        <div class="maps">${item.maps}</div>
        <div class="see-below">SEE BELOW TO UNDERSTAND MORE...</div>
        <div class="undo-hint">Tap again to UNDO</div>
      </div>
    </div>
  `;
  cubby.addEventListener('click',()=>{
    const wasFlipped = cubby.classList.contains('flipped');
    wardrobe.querySelectorAll('.cubby.flipped').forEach(c=>c.classList.remove('flipped'));
    if(wasFlipped){
      document.getElementById('closetDetail').classList.remove('show');
    } else {
      cubby.classList.add('flipped');
      showClosetDetail(idx);
    }
  });
  wardrobe.appendChild(cubby);
});

function showClosetDetail(idx){
  const item = CLOSET_ITEMS[idx];
  const detail = document.getElementById('closetDetail');
  detail.classList.add('show');
  document.getElementById('closetDetailTitle').textContent = item.name + ' → ' + item.maps;
  document.getElementById('closetDetailTagline').textContent = '"' + item.tagline + '"';
  document.getElementById('closetDetailBody').textContent = item.body;

  const downArrow = `<div class="flow-arrow"><svg width="24" height="26" viewBox="0 0 24 26"><circle cx="12" cy="13" r="11"/><path d="M12 7v12M8 15l4 4 4-4"/></svg></div>`;
  document.getElementById('closetFlow').innerHTML = item.groups.map(g => `
    <div class="flow-group">
      <div class="flow-stage industry">
        <div class="flow-stage-label">Industry</div>
        <div class="flow-chips"><span class="flow-chip">${g.industry}</span></div>
      </div>
      ${downArrow}
      <div class="flow-stage companies">
        <div class="flow-stage-label">Stocks in this industry</div>
        <div class="flow-chips">${g.companies.map(c=>`<span class="flow-chip">${c}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('closetDetailButtons').innerHTML = routeButtonsHTML(item.routes);
  detail.scrollIntoView({behavior:'smooth', block:'nearest'});
}

/* init defaults */
selectJewel(0);
selectDream(2);

/* ---------- SCROLL REVEAL (pop-in half from left, half from right) ---------- */
function setupReveal(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  const items = [...container.children];
  if(!items.length) return;
  items.forEach((el,i)=>{
    el.classList.add('reveal-pop', i % 2 === 0 ? 'from-left' : 'from-right');
    el.style.transitionDelay = (i % 6) * 70 + 'ms';
  });
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
  items.forEach(el=>observer.observe(el));
}

['jewelPicker','streetGrid','dreamGrid','cartOptions','wardrobe'].forEach(setupReveal);

