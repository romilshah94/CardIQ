// CardIQ data. Edit values here, bump DATA_ASOF, and bump VERSION in sw.js so installed copies refresh.
// Classic script (no build step): everything below is a global used by the inline script in index.html.

// ── DATA VERSION + period helpers ──
const DATA_ASOF = '23 Dec 2026';
const _MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function _ymd(y,m,d){ return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
function _qInfo(dt=new Date()){
  const y=dt.getFullYear(), q=Math.floor(dt.getMonth()/3), last=new Date(y,q*3+3,0).getDate();
  return { key:`${y}Q${q+1}`, label:`${_MON[q*3]} – ${_MON[q*3+2]} ${y}`, end:_ymd(y,q*3+2,last) };
}
function _mInfo(dt=new Date()){
  const y=dt.getFullYear(), m=dt.getMonth(), last=new Date(y,m+1,0).getDate();
  return { key:`${y}-${m+1}`, label:`${_MON[m]} ${y}`, end:_ymd(y,m,last) };
}
const QTR=_qInfo(), MON=_mInfo();

// ── MS_DEFS ──
const MS_DEFS = [
  {
    id:'dcb_q', card:'DCB Metal', emoji:'⚫', grad:'linear-gradient(135deg,#111827,#374151)',
    name:'Quarterly Milestone', period:QTR.label, periodKey:QTR.key, deadline:QTR.end,
    type:'spend', threshold:400000,
    rewardLabel:'10,000 Reward Points', rewardValue:10000,
    rewardNote:'10k RP @ ₹1 face (≈₹16k if sent 1:1 to KrisFlyer)',
    baseRate:3.33, defaultSpend:0, color:'#8E3B5E', urgent:true,
  },
  {
    id:'dcb_yr', card:'DCB Metal', emoji:'⚫', grad:'linear-gradient(135deg,#111827,#374151)',
    name:'Annual Fee Waiver', period:'Card year (edit if renewal differs)', periodKey:'dcb-fy26-27', deadline:'2027-03-31',
    type:'spend', threshold:800000,
    rewardLabel:'Fee waiver', rewardValue:11800, rewardNote:'Waives ₹10,000 + GST',
    baseRate:3.33, defaultSpend:0, color:'#6D28D9', annualOf:'dc',
  },
  {
    id:'mrcc_mo', card:'Amex MRCC', emoji:'🎁', grad:'linear-gradient(135deg,#1E3A8A,#2563EB)',
    name:'4 txns ≥ ₹1,500', period:MON.label, periodKey:MON.key, deadline:MON.end,
    type:'transaction', threshold:4, txnMin:1500,
    rewardLabel:'1,000 Bonus MR', rewardValue:700, rewardNote:'1,000 MR × ₹0.7',
    baseRate:1.4, defaultSpend:0, color:'#2F5D9E',
  },
  {
    id:'mrcc_20k', card:'Amex MRCC', emoji:'🎁', grad:'linear-gradient(135deg,#1E3A8A,#2563EB)',
    name:'₹20K Monthly Spend', period:MON.label+' · stacks with 4-txn bonus', periodKey:MON.key, deadline:MON.end,
    type:'spend', threshold:20000,
    rewardLabel:'1,000 Bonus MR', rewardValue:700, rewardNote:'Use non-voucher spend — vouchers go to Plat Charge ShopWise',
    baseRate:1.4, defaultSpend:0, color:'#3B82F6',
  },
];

// ── CATS ──
const CATS = [
  { id:'ph', e:'🏨', n:'Portal Hotels', s:'Travel with Points (Hopper)', badge:'75.6%', bcls:'cbg', isForex:true,
    best:'HSBC Premier', bsub:'Hopper 36 pts/₹100 → Accor ALL 1:1', rv:75.6, rc:'ng',
    why:'36 pts/₹100 on Premier via Travel with Points → Accor ALL 1:1 at ₹2.1 = ₹75.6 per ₹100. Still the top return in the wallet.',
    cav:'18,000 accelerated pts/month cap, shared with TravelOne and with flights. Spend the cap on hotels first (2× flights).',
    alts:[{l:'TravelOne Hopper',r:'50.4%',n:'24 pts/₹100 · same shared cap'},{l:'DCB SmartBuy 10X',r:'33.3%',n:'10k RP/mo cap · ≈53% if RP → KrisFlyer 1:1'}],
    dynCards:[
      {id:'premier_h',card:'HSBC Premier Hopper',rate:75.6,note:'36 pts/₹100 → Accor ALL 1:1',cls:'top',ptsRate:36,ptsProg:'HSBC pts'},
      {id:'travelone_h',card:'TravelOne Hopper',rate:50.4,note:'24 pts/₹100 → Accor ALL 1:1 · shared 18k cap',cls:'hi',ptsRate:24,ptsProg:'HSBC pts'},
      {id:'dcb_sb_h',card:'DCB SmartBuy Hotels',rate:33.3,note:'10X = 33.3 RP/₹100 · 10k RP/mo cap',cls:'hi',ptsRate:33.3,ptsProg:'HDFC RP'},
    ]
  },
  { id:'pf', e:'✈️', n:'Portal Flights', s:'Travel with Points (Hopper)', badge:'37.8%', bcls:'cbg', isForex:true,
    best:'HSBC Premier', bsub:'Hopper 18 pts/₹100 → Accor ALL 1:1', rv:37.8, rc:'ng',
    why:'18 pts/₹100 on Premier → Accor ALL 1:1 = ₹37.8 per ₹100. TravelOne earns 16 pts on the same shared cap.',
    cav:'Same 18k/month shared cap as hotels. Travel with Points may add a per-leg convenience fee — compare the fare first.',
    alts:[{l:'TravelOne Hopper',r:'33.6%',n:'16 pts/₹100'},{l:'DCB SmartBuy 5X',r:'16.7%',n:'16.65 RP/₹100 · inside 10k RP/mo cap'}],
    dynCards:[
      {id:'premier_f',card:'HSBC Premier Hopper',rate:37.8,note:'18 pts/₹100 → Accor ALL 1:1',cls:'hi',ptsRate:18,ptsProg:'HSBC pts'},
      {id:'travelone_f',card:'TravelOne Hopper',rate:33.6,note:'16 pts/₹100 · shared 18k cap',cls:'hi',ptsRate:16,ptsProg:'HSBC pts'},
      {id:'dcb_sb_f',card:'DCB SmartBuy Flights',rate:16.7,note:'5X = 16.65 RP/₹100 · 10k RP/mo cap',cls:'md',ptsRate:16.65,ptsProg:'HDFC RP'},
    ]
  },
  { id:'ai', e:'🇮🇳', n:'Air India Direct', s:'airindia.com · INR', badge:'17.5%', bcls:'cbw', isForex:false,
    best:'Amex Plat Charge', bsub:'Reward Xcelerator 10X = 25 MR/₹100', rv:17.5, rc:'na',
    why:'Air India via Reward Xcelerator earns 25 MR/₹100 × ₹0.7 = 17.5%. Nothing else in the wallet comes close. After 31 Jul 2027 it falls to TravelOne at 8.4% (INR-billed, airline MCC).',
    cav:'Air India\'s offer page lists 1 Aug 2026 – 31 Jul 2027 (Amex\'s Xcelerator terms say to 31 Jan 2028; some sites still show 31 Jan 2027). Amex can end it early — check before a big booking.',
    alts:[{l:'TravelOne (INR)',r:'8.4%',n:'4 pts/₹100 on airline MCC → Accor 1:1 · the fallback after Xcelerator ends'},{l:'Premier Hopper',r:'37.8%',n:'only if the Air India fare is bookable on Travel with Points · shared 18k cap'},{l:'HSBC Premier base',r:'6.3%',n:'3 pts → Accor 1:1'}],
    dynCards:[
      {id:'amex_ai',card:'Amex Plat Charge Xcelerator',rate:17.5,note:'25 MR/₹100 × ₹0.7 · to 31 Jul 2027',cls:'hi',ptsRate:25,ptsProg:'MR'},
      {id:'to_ai',card:'TravelOne (INR)',rate:8.4,note:'4 pts/₹100 airline MCC → Accor 1:1 · fallback after Xcelerator',cls:'md',ptsRate:4,ptsProg:'HSBC pts'},
      {id:'premier_ai',card:'HSBC Premier base',rate:6.3,note:'3 pts/₹100 → Accor 1:1',cls:'lo',ptsRate:3,ptsProg:'HSBC pts'},
    ]
  },
  { id:'af', e:'🛫', n:'Direct Airline MCC', s:'airline websites', badge:'8.4%', bcls:'cbw', isForex:true,
    best:'TravelOne (INR) · Premier (FX)', bsub:'4 pts/₹100 on airline MCC → Accor 1:1', rv:8.4, rc:'na',
    why:'Airline MCC earns 4 pts/₹100 on TravelOne when INR-billed = 4 × ₹2.1 = 8.4%. Foreign-currency fares: Premier base 3 pts − 1.167% forex ≈ 5.1% beats TravelOne (8.4% − 4.13% ≈ 4.3%).',
    cav:'Book via Premier Hopper instead whenever the fare exists there (37.8%). TravelOne renewal decision is still pending: if it closes, direct airline falls to Premier base 6.3% (INR) / 5.1% (FX).',
    alts:[{l:'HSBC Premier base',r:'6.3% / 5.1% FX',n:'3 pts → Accor 1:1'},{l:'DCB Metal',r:'~3.3%',n:'3.33 RP/₹100 + quarterly milestone while open'}],
    dynCards:[
      {id:'to_af',card:'TravelOne (INR)',rate:8.4,note:'4 pts/₹100 → Accor 1:1',cls:'md',ptsRate:4,ptsProg:'HSBC pts'},
      {id:'premier_af',card:'HSBC Premier (INR)',rate:6.3,note:'3 pts/₹100 → Accor 1:1',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'premier_fx',card:'HSBC Premier (FX-billed)',rate:5.1,note:'3 pts/₹100 − 1.167% forex',cls:'lo',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'dcb_af',card:'DCB Metal',rate:3.3,note:'3.33 RP/₹100 · counts to ₹4L quarter',cls:'lo',ptsRate:3.33,ptsProg:'HDFC RP'},
    ]
  },
  { id:'gf', e:'🌍', n:'Generic Forex', s:'non-travel MCC abroad', badge:'5.1%', bcls:'cbw', isForex:true,
    best:'HSBC Premier', bsub:'0.99% markup · 3 pts base', rv:5.1, rc:'nb',
    why:'3 pts/₹100 → Accor ALL = 6.3% gross, minus 1.167% forex = ~5.1% net. Lowest markup in the stack.',
    cav:'TravelOne forex offers have all expired (standard 4.13%). Utilities/insurance on Premier share a ₹1L/month cap.',
    alts:[{l:'TravelOne',r:'~4.3%',n:'4 pts forex − 4.13%'},{l:'DCB Metal',r:'~2.0%',n:'3.33% − 2.36% + 1% Valueback'},{l:'Amex Plat Charge',r:'~1.1%',n:'7.5 MR × ₹0.7 − 4.13%'}],
    dynCards:[
      {id:'premier_gf',card:'HSBC Premier',rate:5.1,note:'3 pts − 1.167% forex',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'to_gf',card:'TravelOne',rate:4.3,note:'4 pts − 4.13% forex',cls:'lo',ptsRate:4,ptsProg:'HSBC pts'},
      {id:'dcb_gf',card:'DCB Metal + Valueback',rate:2.0,note:'3.33 RP − 1.36% net forex',cls:'lo'},
      {id:'amex_gf',card:'Amex Plat Charge',rate:1.1,note:'3X intl = 7.5 MR × ₹0.7 − 4.13%',cls:'lo'},
    ]
  },
  { id:'gg', e:'🎪', n:'GetYourGuide', s:'MCC 7991 – entmt.', badge:'5.1%', bcls:'cbw', isForex:true,
    best:'HSBC Premier', bsub:'Base 3 pts · 0.99% markup', rv:5.1, rc:'nb',
    why:'MCC 7991 gets no travel acceleration anywhere. With MR at ₹0.7, Plat Charge 3X intl nets only ~1.1% after forex, so Premier base (~5.1%) wins.',
    cav:'Changed from earlier advice (which assumed MR at ₹1.5). Re-check if you value MR higher for a specific Marriott redemption.',
    alts:[{l:'Amex Plat Charge',r:'~1.1%',n:'7.5 MR/₹100 − 4.13% forex · FHR-type perks only'}],
    dynCards:[
      {id:'premier_gg',card:'HSBC Premier',rate:5.1,note:'3 pts − 1.167% forex',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'amex_gg',card:'Amex Plat Charge',rate:1.1,note:'3X intl at ₹0.7/MR − 4.13%',cls:'lo'},
    ]
  },
  { id:'kl', e:'🎫', n:'Klook / Tours', s:'MCC 4722', badge:'8.4%', bcls:'cbw', isForex:true,
    best:'TravelOne (INR) · Premier (FX)', bsub:'Billing currency decides', rv:8.4, rc:'na',
    why:'Klook = MCC 4722. INR-billed: TravelOne 4 pts → 8.4%. Foreign-currency billed (e.g. SGD): Premier 5.1% beats TravelOne 4.3% because of the markup gap.',
    cav:'Check the checkout currency before paying.',
    alts:[{l:'Premier (foreign ccy)',r:'5.1%',n:'3 pts − 1.167%'},{l:'TravelOne (foreign ccy)',r:'4.3%',n:'4 pts − 4.13%'}],
    dynCards:[
      {id:'to_kl',card:'TravelOne (INR-billed)',rate:8.4,note:'4 pts/₹100 on MCC 4722 → Accor 1:1',cls:'hi',ptsRate:4,ptsProg:'HSBC pts'},
      {id:'premier_kl',card:'HSBC Premier (FX-billed)',rate:5.1,note:'3 pts − 1.167% forex',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'to_klfx',card:'TravelOne (FX-billed)',rate:4.3,note:'4 pts − 4.13% forex',cls:'lo'},
    ]
  },
  { id:'hd', e:'🛎️', n:'Hotel Direct', s:'marriott.com, accor.com…', badge:'6.3%', bcls:'cbw', isForex:false,
    best:'HSBC Premier', bsub:'3 pts/₹100 → Accor 1:1', rv:6.3, rc:'na',
    why:'Direct hotel sites (no portal): Premier base 3 pts/₹100 → Accor 1:1 at ₹2.1 = 6.3% INR-billed, ~5.1% if billed abroad. Marriott stays too: Premier → Accor beats the HDFC Bonvoy card (≈4.3% at ₹0.8/pt) and Amex MR → Bonvoy 1:1 (≈2.0%).',
    cav:'Use Premier Hopper (75.6%) whenever the property is bookable there. The HDFC Marriott Bonvoy card is held for its yearly free night and elite-night credits, not for spend. HDFC may have cut Bonvoy earn from ₹150 to ₹200 per cycle on 15 May 2026 (unconfirmed): that would put it at ~3.2%.',
    alts:[{l:'HDFC Marriott Bonvoy',r:'~4.3%',n:'Marriott only · 8 pts/₹150 × ₹0.8 · ₹3,000 fee · keep for benefits'},{l:'DCB Metal',r:'~3.3%',n:'3.33 RP/₹100 + quarterly milestone while open'},{l:'Amex Plat Charge FHR',r:'perks',n:'Breakfast, upgrade, late checkout — earn is weak (2.5 MR/₹100)'}],
    dynCards:[
      {id:'premier_hd',card:'HSBC Premier base',rate:6.3,note:'3 pts/₹100 → Accor 1:1 · uncapped',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'hdfc_bv_hd',card:'HDFC Marriott Bonvoy (Marriott only)',rate:4.3,note:'8 pts/₹150 × ₹0.8 · 3.2% if ₹200 cycle',cls:'lo'},
      {id:'dcb_hd',card:'DCB Metal',rate:3.3,note:'3.33 RP/₹100 · counts to ₹4L quarter',cls:'lo',ptsRate:3.33,ptsProg:'HDFC RP'},
      {id:'amex_fhr',card:'Amex Plat Charge (FHR)',rate:1.75,note:'2.5 MR/₹100 × ₹0.7 + FHR perks',cls:'lo'},
    ]
  },
  { id:'vc', e:'🎟️', n:'Vouchers', s:'GYFTR · ShopWise', badge:'10%', bcls:'cbg', isForex:false,
    best:'DCB SmartBuy GYFTR', bsub:'3X = 10 RP/₹100 up to ~₹45K/mo', rv:10, rc:'ng',
    why:'DCB 3X on GYFTR vouchers ≈ 10% until the 3,000 accelerated RP/month voucher sub-cap (bonus portion only, ≈₹45K spend). Then Plat Charge ShopWise 5X = 12.5 MR/₹100 ≈ 8.75%.',
    cav:'ShopWise Amazon Pay: 1.5% + GST (1.77%) fee → ~7% net; Nykaa carries no fee. Check the Amazon Pay ₹10K/month ShopWise cap. Voucher RP sit inside DCB\'s 10k RP/month SmartBuy cap.',
    alts:[{l:'Plat Charge ShopWise (Nykaa)',r:'8.75%',n:'12.5 MR/₹100 · no fee'},{l:'Plat Charge ShopWise (Amazon)',r:'~7.0%',n:'after 1.77% fee'}],
    dynCards:[
      {id:'dcb_vc',card:'DCB GYFTR 3X',rate:10,note:'≈₹45K/mo before 3k voucher cap',cls:'hi',ptsRate:10,ptsProg:'HDFC RP'},
      {id:'ap_vc_n',card:'Plat Charge ShopWise · Nykaa',rate:8.75,note:'12.5 MR/₹100, no fee',cls:'md',ptsRate:12.5,ptsProg:'MR'},
      {id:'ap_vc_a',card:'Plat Charge ShopWise · Amazon',rate:7.0,note:'12.5 MR on total incl. 1.77% fee',cls:'md',ptsRate:12.5,ptsProg:'MR'},
    ]
  },
  { id:'sw', e:'🛍️', n:'Online brands', s:'Flipkart, Myntra, Swiggy… via ShopWise', badge:'8.75%', bcls:'cbg', isForex:false,
    best:'Plat Charge via ShopWise voucher', bsub:'Buy the brand\'s e-voucher, then pay with it', rv:8.75, rc:'ng',
    why:'On Plat Charge, a ShopWise e-voucher earns 5X = 12.5 MR/₹100 ≈ 8.75%, against 6.3% paying the brand directly on HSBC Premier. Amazon nets ~7.1% after its fee.',
    cav:'Buying through the brand\'s own site no longer earns extra since Reward Multiplier shut on 30 Sep 2026; only the voucher route does. MRCC earns about 2.8% on ShopWise, below Premier direct, so keep MRCC for its monthly bonuses.',
    alts:[{l:'HSBC Premier direct',r:'6.3%',n:'3 pts/₹100 → Accor'},{l:'MRCC via ShopWise',r:'~2.8%',n:'2X = 4 MR/₹100 · rate unverified'}],
    brands:true,
    dynCards:[
      {id:'ap_sw',card:'Plat Charge · ShopWise voucher',rate:8.75,note:'12.5 MR/₹100, no fee on most brands',cls:'hi',ptsRate:12.5,ptsProg:'MR'},
      {id:'pr_sw',card:'HSBC Premier direct',rate:6.3,note:'3 pts/₹100 → Accor 1:1',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
      {id:'mr_sw',card:'MRCC · ShopWise voucher',rate:2.8,note:'4 MR/₹100 (2X, unverified)',cls:'lo',ptsRate:4,ptsProg:'MR'},
    ]
  },
  { id:'ut', e:'💡', n:'Utilities', s:'electricity, broadband', badge:'7.1%', bcls:'cbw', isForex:false,
    best:'Plat Charge → Amazon Pay', bsub:'ShopWise voucher, then pay bill', rv:7.1, rc:'na',
    why:'Buy an Amazon Pay voucher via ShopWise on Plat Charge (~7.1% net of fee) and pay the bill with it. Beats Premier direct (6.3%).',
    cav:'Premier utilities sit in its ₹1L/month capped bucket. Amazon Pay ShopWise cap applies.',
    alts:[{l:'HSBC Premier direct',r:'6.3%',n:'3 pts → Accor · ₹1L/mo capped bucket'}],
    dynCards:[
      {id:'ap_ut',card:'Plat Charge → Amazon Pay',rate:7.1,note:'ShopWise 5X, 1.77% fee',cls:'md'},
      {id:'pr_ut',card:'HSBC Premier direct',rate:6.3,note:'3 pts/₹100 (capped bucket)',cls:'md',ptsRate:3,ptsProg:'HSBC pts'},
    ]
  },
  { id:'fu', e:'⛽', n:'Fuel', s:'petrol pumps', badge:'3.5%', bcls:'cbw', isForex:false,
    best:'MRCC → Plat Charge', bsub:'MRCC for 4 qualifying txns, then Plat Charge', rv:3.5, rc:'na',
    why:'Fuel earns zero on Premier, TravelOne and DCB. MRCC first if you still need the 4 × ₹1,500 bonus this month, then Plat Charge 5 MR/₹100 (~3.5%).',
    cav:'Plat Charge fuel earn capped at 5,000 MR/month (~₹1L). Fuel still counts toward DCB\'s ₹4L quarterly milestone if you need to close it.',
    alts:[{l:'DCB Metal',r:'0% + milestone',n:'Zero earn but counts to ₹4L/qtr'}],
    dynCards:'fuel',
  },
  { id:'is', e:'🛒', n:'INR Shopping', s:'general online/offline', badge:'', bcls:'', isForex:false,
    best:'Compare below', bsub:'Premier · DCB + milestone · MRCC bonuses', rv:0, rc:'ng',
    why:'Premier base (3 pts → Accor) = 6.3% uncapped. DCB rises above it while its quarterly milestone is open.',
    cav:'Enter an amount — milestone boosts update live from the 🎯 tab.',
    alts:[],
    dynCards:'inr',
  },
  { id:'dn', e:'🍽️', n:'Dining', s:'restaurants, cafés', badge:'', bcls:'', isForex:false,
    best:'Compare below', bsub:'Same engine as INR spend', rv:0, rc:'nb',
    why:'Reward Multiplier shut on 30 Sep 2026, so dining is a plain INR comparison now.',
    cav:'Enter an amount for the live comparison.',
    alts:[],
    dynCards:'inr',
  },
  { id:'atm', e:'🏧', n:'Overseas ATM', s:'cash abroad', badge:'0% FX', bcls:'cbg', isForex:true,
    best:'IDFC First WOW', bsub:'0% markup · ₹199+GST flat', rv:0, rc:'ng',
    why:'Treats withdrawals as purchases: 0% forex, 45-day interest-free, ₹199+GST flat fee.',
    cav:'Never use another card for overseas ATM.',
    alts:[],
    dynCards:[{id:'idfc',card:'IDFC First WOW',rate:0,note:'0% markup · ₹199+GST flat · 45-day IFP',cls:'hi',special:'Best — only option'}],
  },
];

// ── CARDS ──
const CARDS = [
  { id:'pr', name:'HSBC Premier', iss:'HSBC India · Mastercard', isPrimary:true, network:'mc', img:'', grad:'linear-gradient(135deg,#0C4A6E,#0284C7)',
    tags:[['PRIMARY','tl'],['0.99% Forex','tg'],['12X Hopper Hotels','tb'],['6X Hopper Flights','tb'],['Pts never expire','tg']],
    earn:[{c:'Hopper Hotels (incl. base)',r:'36 pts',u:'/₹100'},{c:'Hopper Flights (incl. base)',r:'18 pts',u:'/₹100'},{c:'Everything else',r:'3 pts',u:'/₹100 uncapped'},{c:'Utilities/insurance bucket',r:'3 pts',u:'₹1L/mo cap'},{c:'Fuel',r:'0',u:'excluded'}],
    info:`<span class="ia">Forex 0.99%</span> (~1.167% with GST) — lowest in stack.<br><br>20 partners, most 1:1 · TAT ~1 day (Air India/Hainan 5, JAL 10). Exceptions: Turkish/United/Hainan 2:1 · Shangri-La 5:1 · AirAsia 1:3.<br><br>HSBC is the only Indian issuer still at <strong>Accor 1:1</strong>.<br><br>Hopper accelerated cap: 18,000 pts/month, shared with TravelOne.`},
  { id:'dc', name:'Diners Club Black Metal', iss:'HDFC Bank · Diners', network:'dc', img:'', grad:'linear-gradient(135deg,#111827,#374151)',
    tags:[['10X SmartBuy Hotels','tb'],['5X Flights','tb'],['3X Vouchers · 3k cap','to'],['₹4L Quarterly','to'],['Valueback 1%','tg']],
    earn:[{c:'All spends',r:'3.33 RP',u:'/₹100 (5/₹150)'},{c:'SmartBuy hotels',r:'10X',u:'33.3 RP/₹100'},{c:'SmartBuy flights',r:'5X',u:'16.65 RP/₹100'},{c:'GYFTR/Woohoo vouchers',r:'3X',u:'3k accel. RP/mo'},{c:'SmartBuy cap (all)',r:'10k RP',u:'/month'},{c:'Fuel',r:'0',u:'still counts to milestone'}],
    info:`<strong>1:1 partners:</strong> KrisFlyer (2–3 day TAT), Flying Blue, Finnair, Vietnam, AirAsia, SpiceJet, IHG, Radisson, Wyndham<br><strong>2:1 partners:</strong> Air India, BA, Qatar, Asia Miles, Aeroplan, Etihad, Thai, Turkish, United, LifeMiles, Accor, Marriott, Club ITC<br><br><span class="ig">Avios chain:</span> DCB → Finnair 1:1 → BA 1:1 → Qatar 1:1, same day (vs Qatar direct 2:1).<br><br>Forex 2% + GST; Global Valueback returns 1% → ~1.36% net.<br><br>Voucher sub-cap (since 1 Jul 2026) sits inside the 10k overall SmartBuy cap.`},
  { id:'to', name:'HSBC TravelOne', iss:'HSBC India · Mastercard', network:'mc', img:'', grad:'linear-gradient(135deg,#881337,#C2410C)',
    tags:[['Hopper 24X Hotels','tb'],['Accor 1:1','tg'],['4.13% Forex','tr'],['Renewal decision pending','to']],
    earn:[{c:'Hopper hotels',r:'24 pts',u:'/₹100'},{c:'Hopper flights',r:'16 pts',u:'/₹100'},{c:'Travel & forex MCCs',r:'4 pts',u:'/₹100'},{c:'Other',r:'2 pts',u:'/₹100'},{c:'Fuel',r:'0',u:'excluded'}],
    info:`Same 20 partners as Premier, mostly 1:1.<br><br>Forex offers expired (3.5% cashback ended 30 Jun; 0% promo ended 30 Sep). Standard 4.13%.<br><br>Best remaining niches: <strong>INR-billed airline MCC and Klook/MCC 4722</strong> (8.4%).<br><br><span class="iw">Points pool is separate from Premier</span> — confirm with RM whether they can merge before closing.`},
  { id:'ap', name:'Amex Platinum Charge', iss:'American Express', network:'amex', img:'', grad:'linear-gradient(135deg,#1F2937,#4B5563)',
    tags:[['Xcelerator AI 10X','to'],['ShopWise 5X','tb'],['Marriott 1:1','tg'],['Hilton 1:1.5','tg']],
    earn:[{c:'Base',r:'1 MR',u:'/₹40'},{c:'International (3X)',r:'7.5 MR',u:'/₹100'},{c:'ShopWise (5X)',r:'12.5 MR',u:'/₹100'},{c:'Air India Xcelerator',r:'25 MR',u:'/₹100 to 31 Jul 27'},{c:'Fuel',r:'5 MR',u:'/₹100 · 5k MR/mo cap'}],
    info:`<strong>MR transfer list (checked 18 Aug 2026)</strong><br>• Marriott 1:1 · Hilton 1:1.5 (up from 0.9) · Virgin 5:4 (up from 2:1)<br>• KrisFlyer, BA, Qatar, Asia Miles 2:1<br>• <span class="iw">Etihad dropped 1 Jul 2026</span> · Emirates suspended · no Accor route<br><br>Forex 3.5% + GST (4.13%). At ₹0.7/MR the forex earn is weak — Premier wins abroad.`},
  { id:'mr', name:'Amex MRCC', iss:'American Express', network:'amex', img:'', grad:'linear-gradient(135deg,#1E3A8A,#2563EB)',
    tags:[['2 bonuses / month','tg'],['Reward Multiplier closed','tr']],
    earn:[{c:'Base',r:'1 MR',u:'/₹50'},{c:'ShopWise (2X, unverified)',r:'4 MR',u:'/₹100'},{c:'4 txns ≥ ₹1,500',r:'+1,000 MR',u:'/month'},{c:'₹20K monthly spend',r:'+1,000 MR',u:'/month (stacks)'}],
    info:`Reward Multiplier shut 30 Sep 2026.<br><br>Both monthly bonuses stack — 2,000 MR (≈₹1,400) for ₹20K of non-voucher spend in ≥4 txns. Put voucher spend on Plat Charge ShopWise instead.`},
  { id:'as', name:'Axis Select', iss:'Axis Bank · Visa', network:'visa', img:'', grad:'linear-gradient(135deg,#5B1236,#97144D)',
    tags:[['Lifetime free (Burgundy)','tg'],['Perks card, not for spend','tr']],
    earn:[{c:'Retail, first ₹20K/month',r:'20 RP',u:'/₹200 ≈ 2%'},{c:'Other spend',r:'10 RP',u:'/₹200 ≈ 1%'},{c:'Transfer',r:'10:1',u:'to partners'}],
    info:`Upgraded from Axis Rewards (ex-Citi Rewards) in Dec 2026; lifetime free on the Burgundy account.<br><br>EDGE Reward Points are worth about ₹0.20, so even the 2X retail rate (~2%) trails HSBC Premier (6.3%). Keep it for its perks, such as Swiggy discounts and lounge visits, not for routing spend. No points on fuel, insurance, utilities, wallets, rent or government payments.`},
];

// ── RETURNS ──
const RETURNS=[
  {s:'Hopper Hotels',c:'HSBC Premier',v:'75.6%',cls:'top'},
  {s:'Hopper Hotels',c:'TravelOne',v:'50.4%',cls:'hi'},
  {s:'Hopper Flights',c:'HSBC Premier',v:'37.8%',cls:'hi'},
  {s:'SmartBuy Hotels 10X',c:'DCB Metal',v:'33.3%',cls:'hi'},
  {s:'Air India via Xcelerator',c:'Amex Plat Charge',v:'17.5%',cls:'md',isnew:true},
  {s:'SmartBuy Flights 5X',c:'DCB Metal',v:'16.7%',cls:'md',isnew:true},
  {s:'GYFTR vouchers 3X (≤₹45K/mo)',c:'DCB Metal',v:'~10%',cls:'md',isnew:true},
  {s:'ShopWise Nykaa / Amazon',c:'Amex Plat Charge',v:'8.75% / 7%',cls:'md',isnew:true},
  {s:'Direct airline MCC (INR)',c:'TravelOne',v:'8.4%',cls:'md',isnew:true},
  {s:'Klook INR-billed',c:'TravelOne',v:'8.4%',cls:'md',isnew:true},
  {s:'General INR spend / direct hotel',c:'HSBC Premier',v:'6.3%',cls:'lo',isnew:true},
  {s:'Generic forex / GetYourGuide',c:'HSBC Premier',v:'~5.1%',cls:'lo',isnew:true},
  {s:'Fuel',c:'Amex Plat Charge',v:'3.5%',cls:'lo'},
];

// ── NEWS ──
// ── ShopWise (Amex e-voucher platform, replaced GYFTR Feb 2026; Reward Multiplier brand portal shut 30 Sep 2026) ──
// Buy a brand's e-voucher on ShopWise with an Amex card, then pay the brand with it.
// pts = MR per ₹100 of voucher. MR valued at ₹0.7. fee = convenience fee incl. GST, charged on the voucher value.
const SHOPWISE = {
  mrVal: 0.7,
  cards: [
    { id:'ap', name:'Plat Charge', pts:12.5, mult:'5X', verified:true,  src:'Amex Platinum Card benefits page' },
    { id:'mr', name:'MRCC',        pts:4,    mult:'2X', verified:false, src:'Amex rewards page lists a 2X tier; MRCC not named there' },
  ],
  brands: [
    { n:'Amazon Pay / Shopping', fee:0.0177, cap:'₹10K/month', note:'1.5% + GST fee since 25 Jul 2025' },
    { n:'Flipkart',  fee:0 }, { n:'Myntra', fee:0 }, { n:'Nykaa', fee:0 },
    { n:'Swiggy',    fee:0 }, { n:'Zomato', fee:0 }, { n:'Blinkit', fee:0 },
    { n:'BigBasket', fee:0 }, { n:'Croma',  fee:0 }, { n:'Tata CLiQ', fee:0 },
    { n:'MakeMyTrip', fee:0 }, { n:'Uber',  fee:0 },
  ],
  caveat:'Fees: only Amazon is known to carry one; brand list and fees from third-party summaries, so check the voucher page before paying. Voucher spend may not count toward MRCC\'s monthly bonuses.',
};
// Net return % on ₹100 of voucher: MR is earned on the amount charged (voucher + fee).
const swNet = (pts, fee) => +(pts * SHOPWISE.mrVal * (1 + fee) - fee * 100).toFixed(2);

// Time-bound earn offers. Each one joins the home "Next up" ranking alongside milestones and fee waivers.
const OFFERS = [
  { card:'Amex Platinum Charge', name:'Air India 10X (Xcelerator)', end:'2027-07-31',
    what:'25 MR/₹100 on Air India · ~17.5%', go:'spend', cat:'ai' },
];

const NEWS = [
  {
    id:'amex_ai_transfer', hot:true,
    title:'Amex MR now transfers to Air India Maharaja Club',
    summary:'Since 8 Dec 2026 Membership Rewards convert to Maharaja Points at 5:2 on the Platinum Card and Centurion, and 3:1 on Platinum Reserve, Platinum Travel, Gold, MRCC and SmartEarn. Minimum 900 points; usually instant, up to 7 days.',
    src:'Card Advisor', srcCls:'src-cm',
    url:'https://cardadvisor.in/press/credit-card-changes-2026-w50',
    date:'Dec 2026', tags:['Airlines','Strategy'],
    impact:'🟡 Medium — about ₹0.40 per MR at ₹1 per Maharaja point, below the ₹0.7 anchor, so Marriott or Virgin still win. It does open a route to Air India. Confirm the Platinum Charge ratio in the Amex app.',
  },
  {
    id:'amex_percard', hot:false,
    title:'Amex MR balances now held per card',
    summary:'From 15 Nov 2026 Amex India keeps the Membership Rewards balance at individual card level, and redemptions draw only on that card. Press reports of a 9 Nov deduction on cancelled cards were reportedly reversed; Amex has not confirmed.',
    src:'PickMyCard', srcCls:'src-cm',
    url:'https://www.pickmycard.in/blog/pickmycard-news-roundup-november-2026',
    date:'Nov 2026', tags:['Strategy'],
    impact:'🟡 Medium — MRCC and Platinum Charge points no longer pool. Decide which card holds each transfer, and move points before closing any Amex card.',
  },
  {
    id:'amex_rerate', hot:false,
    title:'Amex India: Hilton 1:1.5, Virgin 5:4',
    summary:'From 18 Aug 2026 MR → Hilton went from 1:0.9 to 1:1.5 and MR → Virgin Points from 2:1 to 5:4. Not announced; may or may not be permanent.',
    src:'Live From A Lounge', srcCls:'src-lfal',
    url:'https://livefromalounge.com/american-express-membership-rewards-gets-a-rare-rerating-in-india-with-better-transfers-to-virgin-atlantic-and-hilton-honors/',
    date:'Aug 2026', tags:['Airlines','Hotels','Strategy'],
    impact:'🟢 Medium — Virgin is now the best MR airline exit on ratio. Check award pricing before moving.',
  },
  {
    id:'amex_list', hot:false,
    title:'Amex India transfer list: Etihad gone',
    summary:'Seven partners left: Marriott 1:1, Hilton, Virgin, and KrisFlyer/BA/Qatar/Asia Miles at 2:1. Etihad dropped 1 Jul 2026; Emirates still suspended.',
    src:'Magnify', srcCls:'src-cm',
    url:'https://magnify.club/guides/amex-india-transfer-partners/',
    date:'Aug 2026', tags:['Devaluation','Airlines'],
    impact:'🟡 Medium — Etihad now via HSBC 1:1 or HDFC 2:1.',
  },
  {
    id:'pt_deval', hot:false,
    title:'Amex Platinum Travel devalued again',
    summary:'From 10 Sep 2026 the ₹1.9L milestone pays nothing and ₹7L swaps 22,500 MR for a ₹20,000 Taj e-gift card. From 1 Oct, lounge visits need ₹1L spend in the prior quarter.',
    src:'Live From A Lounge', srcCls:'src-lfal',
    url:'https://livefromalounge.com/american-express-platinum-travel-card-gets-another-devaluation-inr-1-9-lakh-milestone-removed-inr-7-lakh-milestone-rewards-cut-lounge-access-gets-a-spend-condition/',
    date:'Sep 2026', tags:['Devaluation'],
    impact:'🔴 High — only ₹4L (10k MR) and ₹7L (Taj) tiers matter now. Milestones updated in 🎯.',
  },
  {
    id:'hdfc_voucher', hot:false,
    title:'HDFC SmartBuy voucher cap: 3,000 RP/month',
    summary:'Since 1 Jul 2026 GYFTR/Woohoo vouchers earn at most 3,000 accelerated RP/month, inside the 10k overall SmartBuy cap on DCB Metal. Hotels 10X and flights 5X untouched.',
    src:'CardExpress', srcCls:'src-cm',
    url:'https://cardexpress.in/articles/hdfc-smartbuy-voucher-rewards-capped-3000-devaluation-2026',
    date:'Jul 2026', tags:['Devaluation','Strategy'],
    impact:'🟡 Medium — DCB vouchers still ~10% up to ~₹45K/month; overflow to Plat Charge ShopWise.',
  },
  {
    id:'accor_qr', hot:false,
    title:'Accor → Qatar Avios improved to 2,000:1,500',
    summary:'Accor ALL now converts 2,000 points to 1,500 Qatar Avios (was 1,000). Iberia stays 1:1, Finnair 2,000:1,300; most other airlines 2:1.',
    src:'Accor ALL', srcCls:'src-ll',
    url:'https://all.accor.com/allmobility/index.en.shtml',
    date:'2026', tags:['Hotels','Airlines'],
    impact:'🟡 Low — HSBC → Qatar direct (1:1) still beats HSBC → Accor → Qatar (0.75).',
  },
  {
    id:'avios_india', hot:false,
    title:'Why Avios is the best starting point for Indian travellers',
    summary:'Avios move freely between BA, Qatar, Iberia and Finnair. DCB → Finnair 1:1 → BA → Qatar remains the cheapest HDFC route.',
    src:'The Double Dip', srcCls:'src-dip',
    url:'https://doubledip.in/blog/why-i-recommend-avios-to-every-indian-starting-with-points',
    date:'2026', tags:['Strategy'],
    impact:'🟡 Medium — strategic read for your DCB Finnair chain.',
  },
];

// ── PROGRAMS ──
const PROGRAMS = [
  {
    id:'ai',
    name:'Air India Maharaja Club',
    short:'MAHARAJA CLUB',
    emoji:'🇮🇳',
    bg:'linear-gradient(135deg,#8B0000 0%,#C41E3A 100%)',
    status:'Platinum',
    statusBg:'rgba(167,139,250,.2)',statusTxt:'var(--purple)',
    // Progress: Platinum is the top tier. Maintain with 60 flights or 45k tier points/yr.
    prog:[{label:'Maintain Platinum (Tier Pts)',cur:0,target:45000,unit:'tier pts',color:'var(--purple)',note:'6 tier pts per ₹100 on AI flights'}],
    nextTier:null,
    nextTierLabel:'Platinum is the highest tier',
    perks:['3 upgrade vouchers/yr','20kg extra baggage','Priority check-in & boarding','Star Alliance Gold benefits','Lounge access on AI flights'],
    partners:'HSBC Premier/TravelOne 1:1 (5-day TAT), HDFC DCB 2:1, Amex MR 5:2 (Platinum/Centurion) or 3:1 (other Amex cards) since 8 Dec 2026',
    hotOffer:'💡 HSBC 1:1 is still the best route (5-day TAT). Amex MR now converts too, but only about ₹0.40 per MR.',
    lsKey:'loy_ai',
  },
  {
    id:'accor',
    name:'Accor ALL',
    short:'ALL – ACCOR LIVE LIMITLESS',
    emoji:'🏨',
    bg:'linear-gradient(135deg,#1A0533 0%,#7B2D8B 100%)',
    status:'Gold',
    statusBg:'rgba(251,191,36,.18)',statusTxt:'var(--gold)',
    prog:[{label:'Progress to Platinum',cur:30,target:60,unit:'nights',color:'var(--purple)',note:'Platinum = 60 elite nights or 14,000 status pts/yr'}],
    nextTier:'Platinum',
    nextTierLabel:'Platinum: 60 nights or 14,000 status pts',
    maintainLabel:'Maintain Gold: 30 nights or 7,000 status pts/yr',
    perks:['Late checkout 4pm (Platinum)','Welcome drink','Priority check-in','Room upgrade when available','10% F&B discount'],
    partners:'HSBC Premier/TravelOne 1:1 (only 1:1 route left), HDFC DCB 2:1 · no Amex route',
    hotOffer:'💡 Premier Hopper hotels = fastest path to Accor Platinum nights + points',
    lsKey:'loy_accor',
  },
  {
    id:'marriott',
    name:'Marriott Bonvoy',
    short:'BONVOY',
    emoji:'🏩',
    bg:'linear-gradient(135deg,#660000 0%,#A52020 100%)',
    status:'Titanium Elite',
    statusBg:'rgba(251,146,60,.18)',statusTxt:'var(--amber)',
    prog:[{label:'Progress to Ambassador',cur:75,target:100,unit:'nights',color:'var(--amber)',note:'Ambassador = 100 nights + $23,000 spend'},{label:'Annual Spend (Ambassador)',cur:0,target:23000,unit:'USD',color:'var(--gold)',note:'Both nights AND spend required'}],
    nextTier:'Ambassador Elite',
    nextTierLabel:'Ambassador: 100 nights + $23,000 spend',
    maintainLabel:'Maintain Titanium: 75 nights/yr. Status valid through Feb 2028.',
    perks:['Suite upgrades (select)','48hr Suite Night Guarantee','Lounge access','75% bonus pts','Choice benefit','Your24 checkout'],
    partners:'Amex MR 1:1, HSBC Premier/TravelOne 1:1, HDFC DCB 2:1 · ITC chain dead',
    hotOffer:'💡 Marriott Titanium status valid through Feb 2028 — soft landing if not requalified.',
    lsKey:'loy_marriott',
  },
  {
    id:'krisflyer',
    name:'Singapore Airlines KrisFlyer',
    short:'KRISFLYER',
    emoji:'🇸🇬',
    bg:'linear-gradient(135deg,#003087 0%,#0055A5 100%)',
    status:'Member',
    statusBg:'rgba(56,189,248,.15)',statusTxt:'var(--accent)',
    prog:[{label:'To Elite Silver',cur:0,target:25000,unit:'Elite miles',color:'var(--accent)',note:'Elite Silver: 25k Elite miles/12 months'}],
    nextTier:'Elite Silver',
    nextTierLabel:'Elite Silver: 25,000 Elite miles in 12 months',
    perks:['Earn miles on SQ, SilkAir, Scoot','Partner hotel/car transfers','Best J/F class award redemptions for Indians'],
    partners:'HSBC 1:1 (~1 day), HDFC DCB 1:1 (2–3 days), Amex MR 2:1, Marriott 3:1',
    hotOffer:'💡 HSBC 1:1 (~1 day) is now the cleanest KrisFlyer route. Best value: SQ J class to Europe (~67.5k miles).',
    lsKey:'loy_kf',
  },
  {
    id:'avios',
    name:'British Airways Executive Club',
    short:'AVIOS',
    emoji:'🇬🇧',
    bg:'linear-gradient(135deg,#003580 0%,#075AAA 100%)',
    status:'Member',
    statusBg:'rgba(56,189,248,.15)',statusTxt:'var(--accent)',
    prog:[{label:'Tier Points (to Silver)',cur:0,target:600,unit:'tier pts',color:'var(--accent)',note:'BA Silver: 600 tier points/yr'}],
    nextTier:'Bronze / Silver',
    nextTierLabel:'Bronze: 300 tier pts · Silver: 600 tier pts',
    perks:['Avios shared pool with QR, Iberia, Aer Lingus','Oneworld partner benefits with status','Short-haul India redemptions'],
    partners:'HSBC 1:1, DCB → Finnair 1:1 → BA 1:1, DCB/Amex direct 2:1',
    hotOffer:'💡 DCB → Finnair → BA chain doubles Avios yield vs DCB → Qatar direct (2:1).',
    lsKey:'loy_avios',
  },
  {
    id:'qatar',
    name:'Qatar Airways Privilege Club',
    short:'PRIVILEGE CLUB',
    emoji:'🇶🇦',
    bg:'linear-gradient(135deg,#5C0632 0%,#8B0041 100%)',
    status:'Member',
    statusBg:'rgba(251,191,36,.15)',statusTxt:'var(--gold)',
    prog:[{label:'Qpoints (to Silver)',cur:0,target:150,unit:'Qpoints',color:'var(--gold)',note:'Silver: 150 Qpoints/12 months'}],
    nextTier:'Silver',
    nextTierLabel:'Silver: 150 Qpoints · Gold: 270 · Platinum: 600',
    perks:['Avios shared with BA / Iberia','Al Maha lounge DOH (Platinum)','Oneworld Gold (Platinum = Oneworld Emerald)'],
    partners:'HSBC 1:1, DCB → Finnair → BA → Qatar 1:1, Accor → Qatar 2,000:1,500, Amex/DCB direct 2:1',
    hotOffer:'💡 Accor → Qatar improved to 2,000:1,500 in 2026 — still below HSBC direct 1:1.',
    lsKey:'loy_qr',
  },
  {
    id:'finnair',
    name:'Finnair Plus',
    short:'FINNAIR PLUS',
    emoji:'🇫🇮',
    bg:'linear-gradient(135deg,#003580 0%,#00559E 100%)',
    status:'Member',
    statusBg:'rgba(56,189,248,.12)',statusTxt:'var(--accent)',
    prog:[],
    nextTier:null,
    nextTierLabel:'Base member — used for DCB→Finnair→BA Avios transfer chain',
    perks:['Free transfer to BA Avios 1:1 (instant)','Transfers from HDFC DCB Metal instant'],
    partners:'HDFC DCB Metal → Finnair 1:1 (instant) → BA Avios 1:1 → Qatar Avios 1:1',
    hotOffer:'💡 Primary purpose: DCB→Finnair→BA chain. Keep account active. Avios transfers don\'t reset 18-month expiry.',
    lsKey:'loy_finnair',
  },
];

// ── TX_CUR ──
const TX_CUR = [
  { id:'HD', name:'HDFC Reward Points', short:'HDFC', cards:'DCB Metal', color:'#2F5D9E', pos:[850,150],
    note:'No transfer cap noted · most partners instant · KrisFlyer 2–3 days · Air India a few hours' },
  { id:'HS', name:'HSBC Reward Points', short:'HSBC', cards:'Premier · TravelOne', color:'#C2463C', pos:[150,850],
    note:'No cap · TAT ~1 day (Air India/Hainan 5, JAL 10) · Premier and TravelOne pools are separate' },
  { id:'AM', name:'Amex Membership Rewards', short:'AMEX', cards:'Plat Charge · MRCC', color:'#2E7D6B', pos:[850,850],
    note:'One MR pool across your 3 Amex cards · 3–5 working days · Etihad dropped 1 Jul 2026 · no Accor' },
];

// ── TX_PROG ──
const TX_PROG = [
  {id:'SQ', name:'Singapore KrisFlyer', short:'KrisFlyer', t:'air', v:1.6, anchor:true, al:'Star'},
  {id:'AI', name:'Air India Maharaja Club', short:'Air India', t:'air', v:1.0, al:'Star'},
  {id:'AC', name:'Air Canada Aeroplan', short:'Aeroplan', t:'air', v:1.3, al:'Star'},
  {id:'UA', name:'United MileagePlus', short:'United', t:'air', v:1.1, al:'Star'},
  {id:'TK', name:'Turkish Miles&Smiles', short:'Turkish', t:'air', v:1.2, al:'Star'},
  {id:'TG', name:'Thai Royal Orchid Plus', short:'Thai ROP', t:'air', v:1.0, al:'Star'},
  {id:'AV', name:'Avianca LifeMiles', short:'LifeMiles', t:'air', v:1.2, al:'Star'},
  {id:'BR', name:'EVA Infinity MileageLands', short:'EVA', t:'air', v:1.1, al:'Star'},
  {id:'BA', name:'British Airways Club (Avios)', short:'BA Avios', t:'air', v:1.25, al:'oneworld'},
  {id:'QR', name:'Qatar Privilege Club (Avios)', short:'Qatar Avios', t:'air', v:1.25, al:'oneworld'},
  {id:'AY', name:'Finnair Plus (Avios)', short:'Finnair', t:'air', v:1.25, al:'oneworld'},
  {id:'IB', name:'Iberia Club (Avios)', short:'Iberia', t:'air', v:1.25, al:'oneworld'},
  {id:'CX', name:'Cathay Asia Miles', short:'Asia Miles', t:'air', v:1.2, al:'oneworld'},
  {id:'QF', name:'Qantas Frequent Flyer', short:'Qantas', t:'air', v:1.0, al:'oneworld'},
  {id:'JL', name:'JAL Mileage Bank', short:'JAL', t:'air', v:1.3, al:'oneworld'},
  {id:'FB', name:'Air France-KLM Flying Blue', short:'Flying Blue', t:'air', v:1.2, al:'SkyTeam'},
  {id:'VN', name:'Vietnam Lotusmiles', short:'Lotusmiles', t:'air', v:0.8, al:'SkyTeam'},
  {id:'EY', name:'Etihad Guest', short:'Etihad', t:'air', v:1.0, al:'—'},
  {id:'EK', name:'Emirates Skywards', short:'Emirates', t:'air', v:1.0, al:'—'},
  {id:'VS', name:'Virgin Atlantic (Virgin Points)', short:'Virgin', t:'air', v:1.3, al:'SkyTeam'},
  {id:'HU', name:'Hainan Fortune Wings', short:'Hainan', t:'air', v:0.8, al:'—'},
  {id:'AK', name:'AirAsia Rewards', short:'AirAsia', t:'air', v:0.6, al:'LCC'},
  {id:'SG', name:'SpiceJet SpiceClub', short:'SpiceJet', t:'air', v:0.5, al:'LCC'},
  {id:'ACC', name:'Accor ALL', short:'Accor ALL', t:'hotel', v:2.1, anchor:true},
  {id:'MAR', name:'Marriott Bonvoy', short:'Marriott', t:'hotel', v:0.8, anchor:true},
  {id:'HH', name:'Hilton Honors', short:'Hilton', t:'hotel', v:0.4},
  {id:'IHG', name:'IHG One Rewards', short:'IHG', t:'hotel', v:0.45},
  {id:'WY', name:'Wyndham Rewards', short:'Wyndham', t:'hotel', v:0.8},
  {id:'RD', name:'Radisson Rewards', short:'Radisson', t:'hotel', v:0.35},
  {id:'SHG', name:'Shangri-La Circle', short:'Shangri-La', t:'hotel', v:6.0},
  {id:'ITC', name:'Club ITC', short:'Club ITC', t:'hotel', v:0.9},
];

// ── ANN_DEFS: one row per card — annual spend tracking and annual-fee waiver ──
// fee: annual/renewal fee before GST (null = not confirmed, set it in the app). waiverSpend: annual spend that waives the
// fee (null = no spend-based waiver). verified:true = confirmed from the card's own terms; false = third-party/unconfirmed.
// yearEnd: end of the card year (placeholder: edit in the app to your card anniversary). Checked 28 Nov 2026.
const ANN_DEFS = [
  { id:'pr', card:'HSBC Premier', emoji:'🔷', fee:20000, gst:0.18, waiverSpend:null, yearEnd:'2026-12-31', verified:false,
    note:'Fee is waived through your HSBC Premier relationship balance, not card spend. Joining fee was ₹12,000.',
    src:'HSBC India Premier page / tariff, third-party summaries' },
  { id:'dc', card:'Diners Club Black Metal', emoji:'⚫', fee:10000, gst:0.18, waiverSpend:800000, yearEnd:'2027-03-31', verified:true,
    note:'₹8L annual spend waives the fee. Quarterly ₹4L milestone is tracked above.',
    src:'Earlier CardIQ data' },
  { id:'to', card:'HSBC TravelOne', emoji:'🔶', fee:null, gst:0.18, waiverSpend:null, yearEnd:'2026-12-31', verified:false,
    note:'India fee and waiver terms not confirmed. Enter yours below. Renewal decision is pending.',
    src:'Not found' },
  { id:'ap', card:'Amex Platinum Charge', emoji:'🔘', fee:66000, gst:0.18, waiverSpend:null, yearEnd:'2026-12-31', verified:false,
    note:'No spend-based waiver found; fee is charged at each renewal.',
    src:'Amex India key fact statement, third-party summaries' },
  { id:'mr', card:'Amex MRCC', emoji:'🎁', fee:4500, gst:0.18, waiverSpend:150000, yearEnd:'2026-12-31', verified:false,
    note:'₹1.5L annual spend waives the fee. The 50% waiver for ₹90k–₹1.5L was removed from 11 Oct 2026. Monthly bonuses are tracked above.',
    src:'Third-party summaries of Amex India terms' },
];
