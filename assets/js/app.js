'use strict';
/* ==========================================================
   KCBlendz  ·  Complete App  v3.0
   ========================================================== */

/* ── Store configs ─────────────────────────────────────────── */
const STORES = {
  mauritius: { id:'mauritius', name:'Mauritius Store', city:'Mauritius', currency:'Rs', sym:'Rs\u00a0', wa:'2348024655191', phone:'+234\u00a0802\u00a0465\u00a05191', addr:'Kitchen 2 Kongo, Mauritius', note:'Order & delivery within Mauritius' },
  nigeria:   { id:'nigeria',   name:'Nigeria Store',   city:'Lagos, Nigeria', currency:'NGN', sym:'\u20a6', wa:'2348024655191', phone:'+234\u00a0802\u00a0465\u00a05191', addr:'Lagos, Nigeria', note:'Order & delivery within Lagos' },
  global:    { id:'global',    name:'Global Store',    city:'Worldwide', currency:'USD', sym:'$', wa:'2348024655191', phone:'+234\u00a0802\u00a0465\u00a05191', addr:'International Shipping Available', note:'Shelf-stable products shipped worldwide' }
};

/* ── Product catalogue ─────────────────────────────────────── */
const PRODS = {
  mauritius: [
    /* Glow & Hydration */
    {id:'mu-001',cat:'smoothies',sub:'Glow & Hydration',name:'Glow Splash',      ingr:'Banana · Watermelon · Pineapple',            bnft:'Hydrating · Vitamin C · Skin health',        price:150, c:'#E8763A',cl:'#F5A86E',cd:'#C4520A'},
    {id:'mu-002',cat:'smoothies',sub:'Glow & Hydration',name:'Dew Drop',         ingr:'Banana · Watermelon · Orange',               bnft:'Electrolytes · Refreshing · Antioxidants',   price:150, c:'#E06030',cl:'#F08060',cd:'#A83800'},
    {id:'mu-003',cat:'smoothies',sub:'Glow & Hydration',name:'Radiant Mix',      ingr:'Banana · Pineapple · Orange',                bnft:'Brightening · Vitamin C · Anti-inflammatory',price:150, c:'#D4A520',cl:'#ECC840',cd:'#A07800'},
    {id:'mu-004',cat:'smoothies',sub:'Glow & Hydration',name:'Fresh Glow',       ingr:'Banana · Watermelon · Apple',                bnft:'Cleansing · Hydration · Natural energy',     price:150, c:'#28A04A',cl:'#50C870',cd:'#1A7030'},
    {id:'mu-005',cat:'smoothies',sub:'Glow & Hydration',name:'Tropi-Glow',       ingr:'Banana · Pineapple · Kiwi',                  bnft:'Tropical · Immunity · Digestive support',    price:150, c:'#38B848',cl:'#68D878',cd:'#208030'},
    /* Energy & Weight Gain */
    {id:'mu-006',cat:'smoothies',sub:'Energy & Weight Gain',name:'Power Boost',  ingr:'Banana · Peanut · Oats · Dates',             bnft:'High protein · Sustained energy · Weight gain',price:150,c:'#7B4FC8',cl:'#A078E0',cd:'#5030A0'},
    {id:'mu-007',cat:'smoothies',sub:'Energy & Weight Gain',name:'Nutty Gain',   ingr:'Banana · Peanut Butter · Dates',             bnft:'Calorie dense · Healthy fats · Protein rich', price:150,c:'#9B6030',cl:'#C08058',cd:'#703818'},
    {id:'mu-008',cat:'smoothies',sub:'Energy & Weight Gain',name:'Mass Fuel',    ingr:'Banana · Oats · Dates · Honey',              bnft:'Complex carbs · Slow release · Muscle fuel',  price:150,c:'#C09020',cl:'#DDB040',cd:'#906800'},
    {id:'mu-009',cat:'smoothies',sub:'Energy & Weight Gain',name:'Berry Power',  ingr:'Banana · Strawberry · Dates',                bnft:'Iron rich · Antioxidants · Natural sugars',   price:150,c:'#C83060',cl:'#E05880',cd:'#901040'},
    {id:'mu-010',cat:'smoothies',sub:'Energy & Weight Gain',name:'Choco Gain',   ingr:'Banana · Cocoa Powder · Dates',              bnft:'Magnesium · Mood boost · High calorie',       price:150,c:'#6B3820',cl:'#8B5840',cd:'#451808'},
    /* Detox & Digestion */
    {id:'mu-011',cat:'smoothies',sub:'Detox & Digestion',name:'Clean Green',     ingr:'Banana · Apple · Cucumber',                  bnft:'Alkalising · Anti-bloat · Digestive',         price:150,c:'#1E9050',cl:'#40B870',cd:'#106030'},
    {id:'mu-012',cat:'smoothies',sub:'Detox & Digestion',name:'Belly Reset',     ingr:'Banana · Pineapple · Ginger',                bnft:'Anti-inflammatory · Gut health · Bloating',   price:150,c:'#C8A010',cl:'#E8C030',cd:'#907000'},
    {id:'mu-013',cat:'smoothies',sub:'Detox & Digestion',name:'Fresh Core',      ingr:'Banana · Apple · Carrot',                    bnft:'Beta-carotene · Digestive enzymes · Fibre',   price:150,c:'#D85818',cl:'#F08040',cd:'#A03008'},
    {id:'mu-014',cat:'smoothies',sub:'Detox & Digestion',name:'Mint Flush',      ingr:'Banana · Cucumber · Lemon · Mint',           bnft:'Cooling · Liver cleanse · Refreshing',        price:150,c:'#28B888',cl:'#50D8A8',cd:'#108060'},
    {id:'mu-015',cat:'smoothies',sub:'Detox & Digestion',name:'Zesty Clean',     ingr:'Banana · Apple · Lemon · Ginger',            bnft:'Vitamin C · Detoxifying · Metabolism boost',  price:150,c:'#C8C018',cl:'#E8E040',cd:'#909000'},
    /* Mood & Brain */
    {id:'mu-016',cat:'smoothies',sub:'Mood & Brain',name:'Happy Berry',          ingr:'Banana · Strawberry · Blueberry',            bnft:'Serotonin support · Memory · Focus',          price:150,c:'#5850C8',cl:'#8078E0',cd:'#3028A0'},
    {id:'mu-017',cat:'smoothies',sub:'Mood & Brain',name:'Citrus Lift',          ingr:'Banana · Orange · Pineapple',                bnft:'Mood elevating · Vitamin B · Alertness',      price:150,c:'#E88020',cl:'#F8A850',cd:'#B05800'},
    {id:'mu-018',cat:'smoothies',sub:'Mood & Brain',name:'Kiwi Bliss',           ingr:'Banana · Kiwi · Apple',                      bnft:'Serotonin · Vitamin K · Stress relief',       price:150,c:'#3AA040',cl:'#60C068',cd:'#207020'},
    {id:'mu-019',cat:'smoothies',sub:'Mood & Brain',name:'Calm Glow',            ingr:'Banana · Cocoa Powder · Strawberry',         bnft:'Dopamine · Magnesium · Mood balance',         price:150,c:'#C04070',cl:'#E06090',cd:'#881848'},
    {id:'mu-020',cat:'smoothies',sub:'Mood & Brain',name:'Sweet Focus',          ingr:'Banana · Apple · Dates · Honey',             bnft:'Natural sugar · Cognitive · Sustained energy',price:150,c:'#8848C0',cl:'#A870E0',cd:'#602098'},
    /* Sorbets */
    {id:'mu-021',cat:'sorbets',sub:'Sorbets',name:'Pineapple Chill',             ingr:'Pineapple · Coconut Water',                  bnft:'Refreshing · Low calorie · Dairy-free',       price:130,c:'#D8B818',cl:'#F0D840',cd:'#A08800'},
    {id:'mu-022',cat:'sorbets',sub:'Sorbets',name:'Mango Freeze',                ingr:'Mango · Lime',                               bnft:'Tropical · Vitamin A · Natural coolant',      price:130,c:'#E87020',cl:'#F89848',cd:'#B04800'},
    {id:'mu-023',cat:'sorbets',sub:'Sorbets',name:'Berry Cool',                  ingr:'Strawberry · Watermelon',                    bnft:'Antioxidant · Cooling · Lycopene',            price:130,c:'#C82020',cl:'#E85050',cd:'#900010'},
    {id:'mu-024',cat:'sorbets',sub:'Sorbets',name:'Papaya Frost',                ingr:'Papaya · Pineapple · Lime',                  bnft:'Papain enzyme · Digestive · Tropical',        price:130,c:'#E07030',cl:'#F09060',cd:'#A84810'},
    {id:'mu-025',cat:'sorbets',sub:'Sorbets',name:'Kiwi Ice',                    ingr:'Kiwi · Pineapple · Mint',                    bnft:'Vitamin C · Antioxidant · Fresh',             price:130,c:'#28A848',cl:'#50C870',cd:'#187030'},
    /* Fruit Salads */
    {id:'mu-026',cat:'fruit-salads',sub:'Fruit Salads',name:'Tropical Mix',      ingr:'Pineapple · Mango · Watermelon · Apple',     bnft:'Vitamins A & C · Hydrating · Fibre',         price:180,c:'#E8A020',cl:'#F8C050',cd:'#B07000'},
    {id:'mu-027',cat:'fruit-salads',sub:'Fruit Salads',name:'Berry Blast',       ingr:'Strawberry · Apple · Banana · Kiwi',         bnft:'Antioxidant rich · Immune support',          price:180,c:'#C83060',cl:'#E05880',cd:'#901040'},
    {id:'mu-028',cat:'fruit-salads',sub:'Fruit Salads',name:'Citrus Fresh',      ingr:'Orange · Pineapple · Watermelon',            bnft:'Vitamin C · Hydrating · Alkalising',         price:180,c:'#E07820',cl:'#F09848',cd:'#A85000'},
    {id:'mu-029',cat:'fruit-salads',sub:'Fruit Salads',name:'Rainbow Salad',     ingr:'Apple · Banana · Papaya · Pineapple',        bnft:'Full spectrum vitamins · Digestive',         price:180,c:'#4898D8',cl:'#70B8F0',cd:'#2870A8'},
    {id:'mu-030',cat:'fruit-salads',sub:'Fruit Salads',name:'Kiwi Tropic',       ingr:'Kiwi · Mango · Pineapple · Coconut',         bnft:'Folate · Immune · Tropical freshness',       price:180,c:'#28A848',cl:'#50C870',cd:'#187030'},
    /* Wellness Shots */
    {id:'mu-031',cat:'wellness',sub:'Wellness Shots',name:'Immunity Shot',       ingr:'Ginger · Turmeric · Lemon · Black Pepper',   bnft:'Immune boost · Anti-inflammatory',           price:80, c:'#D89018',cl:'#F0B040',cd:'#A06000'},
    {id:'mu-032',cat:'wellness',sub:'Wellness Shots',name:'Energy Shot',         ingr:'Pineapple · Ginger · Cayenne · Lemon',       bnft:'Metabolism · Circulation · Natural stimulant',price:80, c:'#D84820',cl:'#F07050',cd:'#A02008'},
    {id:'mu-033',cat:'wellness',sub:'Wellness Shots',name:'Glow Shot',           ingr:'Carrot · Orange · Turmeric · Ginger',        bnft:'Skin radiance · Beta-carotene · Vitamin C',  price:80, c:'#E08828',cl:'#F0A858',cd:'#B06008'},
    /* Packs */
    {id:'mu-034',cat:'packs',sub:'Party Packs',name:'Party Pack \u2013 6',       ingr:'6 smoothies · Your choice of flavours',      bnft:'Perfect for gatherings · Mixed flavours',    price:750, c:'#5848C8',cl:'#8878E0',cd:'#3020A0'},
    {id:'mu-035',cat:'packs',sub:'Party Packs',name:'Party Pack \u2013 12',      ingr:'12 smoothies · Mixed or single flavour',     bnft:'Events & corporate · Best value',            price:1400,c:'#4898D8',cl:'#70B8F0',cd:'#2870A8'},
    {id:'mu-036',cat:'packs',sub:'Kiddies Packs',name:'Kiddies Pack',            ingr:'4 kid-friendly fruit blends · No added sugar',bnft:'Ages 3–12 · Natural · Fun',                 price:480, c:'#28A8A8',cl:'#50C8C8',cd:'#187878'},
    {id:'mu-037',cat:'packs',sub:'Kiddies Packs',name:'School Week Pack',        ingr:'5 blends · Monday to Friday',                bnft:'School nutrition · Consistent · Packed',     price:600, c:'#38B048',cl:'#60D070',cd:'#208030'}
  ],
  nigeria: [
    {id:'ng-001',cat:'smoothies',sub:'Signature Blends',name:'Lagoon Splash',    ingr:'Mango · Pineapple · Coconut Water',          bnft:'Tropical · Hydrating · Electrolyte rich',    price:2500,c:'#E8A020',cl:'#F8C050',cd:'#B07000'},
    {id:'ng-002',cat:'smoothies',sub:'Signature Blends',name:'Lagos Heat',       ingr:'Banana · Strawberry · Ginger · Honey',       bnft:'Anti-inflammatory · Immune · Energy',        price:2200,c:'#C83060',cl:'#E05880',cd:'#901040'},
    {id:'ng-003',cat:'smoothies',sub:'Detox',name:'Naija Green',                 ingr:'Spinach · Cucumber · Lemon · Ginger · Apple',bnft:'Alkalising · Iron · Detox · Chlorophyll',    price:2000,c:'#1E9050',cl:'#40B870',cd:'#106030'},
    {id:'ng-004',cat:'smoothies',sub:'Detox',name:'Victoria Garden',             ingr:'Waterleaf · Cucumber · Lime · Pineapple',    bnft:'Local greens · Kidney health · Cleansing',   price:2000,c:'#28A848',cl:'#50C870',cd:'#187030'},
    {id:'ng-005',cat:'smoothies',sub:'Energy',name:'Abuja Sunrise',              ingr:'Carrot · Orange · Ginger · Turmeric',        bnft:'Beta-carotene · Immune · Morning fuel',      price:2200,c:'#E08828',cl:'#F0A858',cd:'#B06008'},
    {id:'ng-006',cat:'sorbets',sub:'Sorbets',name:'Tropical Chill',              ingr:'Mango · Pineapple · Lime',                   bnft:'Refreshing · Natural · Dairy-free',          price:1800,c:'#E8A020',cl:'#F8C050',cd:'#B07000'},
    {id:'ng-007',cat:'wellness',sub:'Wellness Shots',name:'Agbo Shot',           ingr:'Moringa · Ginger · Lemon · Honey',           bnft:'Nigerian superherb · Nutritional powerhouse',price:800, c:'#28A848',cl:'#50C870',cd:'#187030'},
    {id:'ng-008',cat:'wellness',sub:'Wellness Shots',name:'Zobo Detox',          ingr:'Hibiscus · Ginger · Cloves · Lime',          bnft:'Antioxidant · Blood pressure · Traditional', price:800, c:'#C82040',cl:'#E85060',cd:'#900018'},
    {id:'ng-009',cat:'packs',sub:'Party Packs',name:'Owambe Pack',               ingr:'10 smoothies · Your choice of flavours',     bnft:'Party ready · Mixed flavours · Bulk saving', price:20000,c:'#5848C8',cl:'#8878E0',cd:'#3020A0'},
    {id:'ng-010',cat:'packs',sub:'Kiddies Packs',name:'School Pack',             ingr:'5 kiddies blends · No sugar added',          bnft:'School week · Nutritious · Kid approved',    price:8000,c:'#28A8A8',cl:'#50C8C8',cd:'#187878'}
  ],
  global: [
    {id:'gl-001',cat:'powders',sub:'Fruit Powders',name:'Mango Fruit Powder',    ingr:'100% freeze-dried mango · No additives · 250g',  bnft:'Vitamin A & C · Long shelf life · Versatile',   price:18,c:'#E8A020',cl:'#F8C050',cd:'#B07000'},
    {id:'gl-002',cat:'powders',sub:'Fruit Powders',name:'Baobab Powder',         ingr:'Organic baobab fruit · Cold-processed · 200g',   bnft:'Prebiotic · Vitamin C · African superfruit',    price:22,c:'#C09020',cl:'#DDB040',cd:'#906800'},
    {id:'gl-003',cat:'powders',sub:'Fruit Powders',name:'Moringa Powder',        ingr:'Pure organic moringa leaf · 150g',               bnft:'Complete protein · Iron · 47 antioxidants',     price:20,c:'#28A848',cl:'#50C870',cd:'#187030'},
    {id:'gl-004',cat:'teas',sub:'Fruit Teas',name:'Hibiscus Flower Tea',         ingr:'Dried hibiscus · Nigerian origin · 100g',        bnft:'Blood pressure · Antioxidant · Ruby red',       price:12,c:'#C82040',cl:'#E85060',cd:'#900018'},
    {id:'gl-005',cat:'teas',sub:'Fruit Teas',name:'Moringa Green Tea',           ingr:'Moringa leaf · Lemongrass blend · 80g',          bnft:'Daily detox · Alkalising · Natural energy',     price:14,c:'#1E9050',cl:'#40B870',cd:'#106030'},
    {id:'gl-006',cat:'dried',sub:'Dried Fruits',name:'Dried Pineapple Slices',   ingr:'Sun-dried pineapple · No sugar added · 150g',    bnft:'Bromelain · Long shelf life · Natural sweet',   price:14,c:'#D8B818',cl:'#F0D840',cd:'#A08800'},
    {id:'gl-007',cat:'dried',sub:'Dried Fruits',name:'Dried Mango Strips',       ingr:'Dehydrated mango · No preservatives · 150g',     bnft:'Fibre · Vitamin A · Chewy snack',               price:15,c:'#E8A020',cl:'#F8C050',cd:'#B07000'},
    {id:'gl-008',cat:'dried',sub:'Dried Fruits',name:'Baobab Fruit Pieces',      ingr:'Whole dried baobab chunks · 120g',               bnft:'Prebiotic fibre · Calcium · Unique texture',    price:18,c:'#C09020',cl:'#DDB040',cd:'#906800'}
  ]
};

/* ── Builder data ──────────────────────────────────────────── */
const FRUITS = [
  {id:'banana',    name:'Banana',    note:'Creamy base',      c:'#D8B818'},
  {id:'strawberry',name:'Strawberry',note:'Sweet & tart',     c:'#C83060'},
  {id:'mango',     name:'Mango',     note:'Tropical',         c:'#E8A020'},
  {id:'pineapple', name:'Pineapple', note:'Bright & tangy',   c:'#D8C018'},
  {id:'kiwi',      name:'Kiwi',      note:'Vitamin C rich',   c:'#38A840'},
  {id:'watermelon',name:'Watermelon',note:'Hydrating',        c:'#C82840'},
  {id:'orange',    name:'Orange',    note:'Citrus burst',     c:'#E87820'},
  {id:'apple',     name:'Apple',     note:'Crisp & clean',    c:'#28A050'},
  {id:'blueberry', name:'Blueberry', note:'Antioxidant',      c:'#5048B8'},
  {id:'peach',     name:'Peach',     note:'Soft & sweet',     c:'#E09860'},
  {id:'grapes',    name:'Grapes',    note:'Resveratrol',      c:'#8840B0'},
  {id:'coconut',   name:'Coconut',   note:'Creamy tropical',  c:'#A89870'}
];
const ADDONS = [
  {id:'ginger',  name:'Ginger',       px:20, bnft:'Anti-inflammatory'},
  {id:'oats',    name:'Oats',         px:20, bnft:'Slow-release energy'},
  {id:'chia',    name:'Chia Seeds',   px:20, bnft:'Omega-3 & fibre'},
  {id:'peanut',  name:'Peanut Butter',px:20, bnft:'Protein & healthy fats'},
  {id:'cocoa',   name:'Cocoa Powder', px:20, bnft:'Magnesium & mood'},
  {id:'honey',   name:'Raw Honey',    px:20, bnft:'Natural sweetener'},
  {id:'dates',   name:'Dates',        px:20, bnft:'Natural iron source'},
  {id:'lemon',   name:'Lemon',        px:20, bnft:'Alkalising & detox'},
  {id:'turmeric',name:'Turmeric',     px:20, bnft:'Anti-inflammatory'},
  {id:'moringa', name:'Moringa',      px:30, bnft:'Complete nutrition'}
];
const SIZES = [
  {id:'sm', label:'Small',  ml:'300ml', extra:0},
  {id:'md', label:'Medium', ml:'450ml', extra:30},
  {id:'lg', label:'Large',  ml:'600ml', extra:70}
];
const BASE_PRICE = {mauritius:150, nigeria:2000, global:12};

/* ── Categories ───────────────────────────────────────────── */
const CATS_MU = [
  {id:'all',          label:'All Products',    ic:'M2 4h12v1.5H2zm0 3h12v1.5H2zm0 3h8v1.5H2z'},
  {id:'smoothies',    label:'Smoothies',       ic:'M4 2h8l1.5 3H2.5L4 2zm-2 4h12l-2 9H4L2 6z'},
  {id:'sorbets',      label:'Sorbets',         ic:'M8 14l-5 2v-2l5-3zm0 0l5 2v-2l-5-3zm0-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'},
  {id:'fruit-salads', label:'Fruit Salads',    ic:'M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm0 3L6 9h4L8 5zm-4 7h8'},
  {id:'wellness',     label:'Wellness Shots',  ic:'M9 2H7L6 6l2 1 2-1L9 2zm-1 5v7M5 9l2 1m4-1-2 1'},
  {id:'packs',        label:'Party Packs',     ic:'M2 7h12v8H2zm3-5h6l1 5H4zm3 8v2'}
];
const CATS_GL = [
  {id:'all',    label:'All Products',  ic:'M2 4h12v1.5H2zm0 3h12v1.5H2zm0 3h8v1.5H2z'},
  {id:'powders',label:'Fruit Powders', ic:'M6 2h4l2 4H4L6 2zm-2 4h8l-1 7H5L4 6z'},
  {id:'teas',   label:'Fruit Teas',    ic:'M3 6h10v8H3zm7-4V4H6v2m7 4h2'},
  {id:'dried',  label:'Dried Fruits',  ic:'M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm0 3v3l2 2'}
];
const WELLNESS_ARTICLES = [
  {tag:'Nutrition',    title:'The Power of Natural Hydration',     excerpt:'How fresh fruits provide superior hydration compared to sports drinks, with electrolytes and vitamins your body actually absorbs.',            read:'4 min read', grad:'linear-gradient(135deg,rgba(40,168,72,.32),rgba(16,96,48,.45))'},
  {tag:'Lifestyle',    title:'Building a Morning Wellness Ritual', excerpt:'Start your day with intention. A simple routine combining movement, hydration and our Glow Shot can transform your energy levels and focus.',    read:'5 min read', grad:'linear-gradient(135deg,rgba(232,134,40,.28),rgba(192,80,8,.40))'},
  {tag:'Ingredients',  title:'Superfoods From African Soil',       excerpt:'Baobab, moringa and hibiscus have fuelled African communities for centuries. Discover why global wellness communities are catching on fast.',    read:'6 min read', grad:'linear-gradient(135deg,rgba(88,80,200,.28),rgba(48,32,160,.40))'},
];

/* ── App state ─────────────────────────────────────────────── */
const S = { store:null, cat:'all', sub:'all', cart:[], bld:{step:0, size:SIZES[0], fruits:[], base:'milk', addons:[]} };

/* ── DOM helpers ───────────────────────────────────────────── */
const $  = id => document.getElementById(id);
const $$ = s  => document.querySelectorAll(s);

/* ── SVG helpers ───────────────────────────────────────────── */
function cupSVG(c, cl, cd, w, h) {
  const uid = (c+w).replace(/[^a-z0-9]/gi,'');
  return `<svg width="${w}" height="${h}" viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="lg${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${cl}" stop-opacity=".94"/>
      <stop offset="100%" stop-color="${cd}" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="sh${uid}" x1="0%" y1="0%" x2="35%" y2="100%">
      <stop offset="0%" stop-color="rgba(255,255,255,.36)"/>
      <stop offset="60%" stop-color="rgba(255,255,255,.08)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </linearGradient>
    <clipPath id="cc${uid}"><path d="M13 24L8 94Q40 107 72 94L67 24Z"/></clipPath>
  </defs>
  <path d="M13 24L8 94Q40 107 72 94L67 24Z" fill="url(#lg${uid})"/>
  <path d="M13 24L8 94Q40 107 72 94L67 24Z" fill="url(#sh${uid})" clip-path="url(#cc${uid})"/>
  <rect x="6" y="17" width="68" height="10" rx="5" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.22)" stroke-width=".7"/>
  <ellipse cx="40" cy="17" rx="34" ry="9" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.18)" stroke-width=".7"/>
  <rect x="47" y="2" width="6" height="54" rx="3" fill="rgba(255,255,255,.30)"/>
  <rect x="48" y="3" width="2.5" height="51" rx="1.25" fill="rgba(255,255,255,.18)"/>
  <path d="M18 38Q24 29 32 38" stroke="rgba(255,255,255,.28)" stroke-width="1.9" fill="none" stroke-linecap="round"/>
  <text x="22" y="73" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="rgba(255,255,255,.26)" letter-spacing="1">KC</text>
</svg>`;
}

function fruitBubble(c) {
  return `<svg width="34" height="34" viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="17" cy="17" r="14" fill="${c}" opacity=".88"/>
  <path d="M12 15Q17 9 22 15Q17 22 12 15Z" fill="rgba(255,255,255,.24)"/>
  <path d="M17 5Q18.5 2 20.5 5" stroke="rgba(255,255,255,.50)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
</svg>`;
}

function flagSVG(id) {
  if (id==='mauritius') return `<svg viewBox="0 0 40 30" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="7.5" fill="#EA2839"/><rect y="7.5" width="40" height="7.5" fill="#003DA5"/><rect y="15" width="40" height="7.5" fill="#FFD100"/><rect y="22.5" width="40" height="7.5" fill="#00A551"/></svg>`;
  if (id==='nigeria')   return `<svg viewBox="0 0 40 30" xmlns="http://www.w3.org/2000/svg"><rect width="13.3" height="30" fill="#008751"/><rect x="13.3" width="13.4" height="30" fill="#fff"/><rect x="26.7" width="13.3" height="30" fill="#008751"/></svg>`;
  return `<svg viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="30" rx="2" fill="#1a3a6b"/><circle cx="20" cy="15" r="9" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill="none"/><line x1="20" y1="6" x2="20" y2="24" stroke="rgba(255,255,255,.4)" stroke-width=".9"/><line x1="11" y1="15" x2="29" y2="15" stroke="rgba(255,255,255,.4)" stroke-width=".9"/><path d="M12 10h16M12 20h16" stroke="rgba(255,255,255,.28)" stroke-width=".9"/></svg>`;
}

/* ── Colour utils ──────────────────────────────────────────── */
function hexA(h, a) { const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16); return `rgba(${r},${g},${b},${a})`; }
function lighten(h, n) { return '#'+[h.slice(1,3),h.slice(3,5),h.slice(5,7)].map(x=>Math.min(255,parseInt(x,16)+n).toString(16).padStart(2,'0')).join(''); }
function darken(h, n)  { return '#'+[h.slice(1,3),h.slice(3,5),h.slice(5,7)].map(x=>Math.max(0,parseInt(x,16)-n).toString(16).padStart(2,'0')).join(''); }

/* ─────────────────────────────────────────────────────────── */
/*  BOOT                                                       */
/* ─────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // restore cart
  try { const d=localStorage.getItem('kcb_cart'); if(d) S.cart=JSON.parse(d); } catch(_) {}
  // store selector buttons
  $$('.ss-card').forEach(c => {
    c.addEventListener('click',  () => selectStore(c.dataset.store));
    c.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') selectStore(c.dataset.store); });
  });
  // Preloader out
  setTimeout(() => { $('preloader').classList.add('out'); setTimeout(() => $('preloader').style.display='none', 520); }, 1400);
});

/* ── Store selection ───────────────────────────────────────── */
function selectStore(id) {
  S.store = STORES[id];
  $('store-sel').classList.add('out');
  $('chip-flag').innerHTML = flagSVG(id);
  $('chip-name').textContent = S.store.name;
  $('strip').innerHTML = `Viewing <strong>${S.store.name}</strong>&ensp;&middot;&ensp;${S.store.note}`;
  updateCartUI();
  setTimeout(() => {
    $('store-sel').style.display = 'none';
    const app = $('app');
    app.classList.add('on');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      app.classList.add('show');
      initApp();
    }));
  }, 500);
}

function changeStore() {
  $('app').classList.remove('show');
  setTimeout(() => {
    $('app').classList.remove('on');
    const ss = $('store-sel');
    ss.style.display = '';
    ss.classList.remove('out');
  }, 380);
}

/* ── Init ──────────────────────────────────────────────────── */
function initApp() {
  buildCatNav();
  buildHeroCups();
  renderProds();
  buildSubscriptions();
  buildWellness();
  buildWellnessArticles();
  initBuilder();
  setupObserver();
  document.addEventListener('keydown', e => { if(e.key==='Escape') { closeCart(); closeBuilder(); } });
}

/* ── Category nav ──────────────────────────────────────────── */
function buildCatNav() {
  const cats = S.store.id==='global' ? CATS_GL : CATS_MU;
  $('cnav-in').innerHTML = cats.map(c => `
    <button class="cat-btn${c.id==='all'?' active':''}" data-cat="${c.id}"
      onclick="setCat('${c.id}',this)" aria-label="Filter: ${c.label}">
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${c.ic}"/></svg>
      ${c.label}
    </button>`).join('');
}

function setCat(id, btn) {
  S.cat = id; S.sub = 'all';
  $$('.cat-btn').forEach(b => b.classList.toggle('active', b===btn));
  renderProds();
  $('prods-sec').scrollIntoView({behavior:'smooth', block:'start'});
}

/* ── Product render ────────────────────────────────────────── */
function renderProds() {
  const all = PRODS[S.store.id] || [];
  let items = S.cat==='all' ? all : all.filter(p => p.cat===S.cat);
  if (S.sub!=='all') items = items.filter(p => p.sub===S.sub);

  const titles = {all:'All Products', smoothies:'Smoothies', sorbets:'Sorbets', 'fruit-salads':'Fruit Salads', wellness:'Wellness Shots', packs:'Party & Kiddies Packs', powders:'Fruit Powders', teas:'Fruit Teas', dried:'Dried Fruits'};
  const subs   = {all:`${all.length} products · Everything we make`, smoothies:'Made to order · 100% natural · No added sugar', sorbets:'Dairy-free · Refreshing · Natural sweetness', 'fruit-salads':'Fresh-cut daily · Seasonal variety', wellness:'Concentrated nutrition · Functional health', packs:'Perfect for groups, events & gifting', powders:'Shelf-stable · 12-month shelf life', teas:'Brew hot or cold · African herbs', dried:'Preserved naturally · No additives'};
  $('ptitle').textContent = titles[S.cat] || 'Products';
  $('psub').textContent   = subs[S.cat]   || '';

  // sub-chips
  const subList = [...new Set(all.filter(p => S.cat==='all' || p.cat===S.cat).map(p => p.sub))];
  const sc = $('sub-chips');
  if (subList.length > 1) {
    sc.classList.remove('hidden');
    sc.innerHTML = `<button class="sc-chip${S.sub==='all'?' on':''}" onclick="setSub('all',this)">All</button>` +
      subList.map(s => `<button class="sc-chip${S.sub===s?' on':''}" onclick="setSub(${JSON.stringify(s)},this)">${s}</button>`).join('');
  } else sc.classList.add('hidden');

  // builder banner visibility
  const bb = $('builder-banner');
  if (bb) bb.style.display = (S.store.id!=='global' && (S.cat==='all'||S.cat==='smoothies')) ? '' : 'none';

  const grid = $('pgrid');
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--w40)" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z"/><path d="M8 12h4"/></svg></div><p style="font-weight:700;color:var(--w80);margin-bottom:6px">No products found</p><p style="font-size:.8rem;color:var(--w40)">We are always expanding our range.</p></div>`;
    return;
  }
  grid.innerHTML = items.map((p,i) => prodCard(p, i)).join('');
  requestAnimationFrame(() => {
    grid.querySelectorAll('.pcard').forEach((c,i) => setTimeout(() => c.classList.add('in'), i*48));
  });
}

function setSub(s, el) {
  S.sub = s;
  $$('.sc-chip').forEach(c => c.classList.toggle('on', c===el));
  renderProds();
}

function prodCard(p, i) {
  const sym = S.store.sym;
  const mesh = `<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.12" viewBox="0 0 200 182" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="168" cy="30" r="70" fill="${p.c}"/><circle cx="22" cy="155" r="58" fill="${p.c}"/></svg>`;
  return `<article class="pcard" role="listitem" aria-label="${p.name}, ${sym}${p.price}">
    <div class="pvis">
      <div class="pvis-bg" style="background:linear-gradient(135deg,${hexA(p.c,.30)} 0%,${hexA(p.cd,.52)} 100%)" aria-hidden="true"></div>
      ${mesh}
      <span class="pvis-badge">${p.sub}</span>
      <div class="pvis-cup">${cupSVG(p.c, p.cl, p.cd, 62, 80)}</div>
    </div>
    <div class="pbody">
      <div class="pname">${p.name}</div>
      <div class="pingr">${p.ingr}</div>
      <div class="pbnft">${p.bnft}</div>
      <div class="pftr">
        <div class="pprice"><span class="pprice-cur">${sym}</span>${p.price.toLocaleString()}</div>
        <button class="padd" onclick="addToCart(event,'${p.id}')" aria-label="Add ${p.name} to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    </div>
  </article>`;
}

/* ── Hero cups ─────────────────────────────────────────────── */
function buildHeroCups() {
  const cups = [
    {c:'#3AA040',cl:'#60C068',cd:'#207020',w:78, h:100,lbl:'Kiwi Bliss'},
    {c:'#E8A020',cl:'#F8C050',cd:'#B07000',w:94, h:122,lbl:'Mango Freeze'},
    {c:'#C83060',cl:'#E05880',cd:'#901040',w:70, h:92, lbl:'Berry Power'}
  ];
  cups.forEach((cup,i) => {
    const w = $(`hcup-${i+1}`); if(w) w.innerHTML = cupSVG(cup.c, cup.cl, cup.cd, cup.w, cup.h);
    const l = $(`hcup-lbl-${i+1}`); if(l) l.textContent = cup.lbl;
  });
}

/* ── Cart ──────────────────────────────────────────────────── */
function addToCart(ev, id) {
  flyAnim(ev.currentTarget);
  const p = (PRODS[S.store.id]||[]).find(x => x.id===id);
  if (!p) return;
  const ex = S.cart.find(i => i.id===id && !i.custom);
  if (ex) ex.qty++;
  else S.cart.push({id, name:p.name, desc:p.ingr, price:p.price, qty:1, c:p.c, cl:p.cl, cd:p.cd, custom:false, storeId:S.store.id});
  persist(); updateCartUI();
  toast(`${p.name} added to cart`);
}
function rmItem(id)   { S.cart = S.cart.filter(i => i.id!==id); persist(); updateCartUI(); }
function qtyChange(id, d) {
  const it = S.cart.find(x => x.id===id);
  if (!it) return;
  it.qty += d;
  if (it.qty<=0) rmItem(id); else { persist(); updateCartUI(); }
}
function persist() { try { localStorage.setItem('kcb_cart', JSON.stringify(S.cart)); } catch(_) {} }

function updateCartUI() {
  const items = S.cart.filter(i => !S.store || i.storeId===S.store.id);
  const qty   = items.reduce((s,i) => s+i.qty, 0);
  const total = items.reduce((s,i) => s+i.price*i.qty, 0);
  const sym   = S.store?.sym || 'Rs\u00a0';

  const ct = $('cart-ct'); if(ct){ ct.textContent=qty; ct.classList.toggle('on',qty>0); }
  const lb = $('cart-label'); if(lb) lb.textContent = qty===0?'Cart':`Cart (${qty})`;
  const cont = $('cart-items'); if(!cont) return;
  const emp  = $('cart-empty');
  cont.querySelectorAll('.citem').forEach(e=>e.remove());
  if (!items.length) { if(emp) emp.style.display='flex'; }
  else {
    if(emp) emp.style.display='none';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'citem';
      el.innerHTML = `
        <div class="citem-vis">${cupSVG(item.c,item.cl,item.cd,52,52)}</div>
        <div class="citem-info">
          <div class="citem-name">${item.name}</div>
          <div class="citem-desc">${item.desc}</div>
          <div class="qty-wr">
            <button class="qty-b" onclick="qtyChange('${item.id}',-1)" aria-label="Decrease quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
            </button>
            <span class="qty-n">${item.qty}</span>
            <button class="qty-b" onclick="qtyChange('${item.id}',1)" aria-label="Increase quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>
        <div class="citem-side">
          <button class="crm" onclick="rmItem('${item.id}')" aria-label="Remove ${item.name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <div class="citem-price">${sym}${(item.price*item.qty).toLocaleString()}</div>
        </div>`;
      cont.appendChild(el);
    });
  }
  const st = $('cart-subtotal'); if(st) st.textContent=`${sym}${total.toLocaleString()}`;
  const gr = $('cart-grand');    if(gr) gr.textContent=`${sym}${total.toLocaleString()}`;
}

function openCart()  { $('cart').classList.add('on'); $('cart-ov').classList.add('on'); document.body.classList.add('no-scroll'); }
function closeCart() { $('cart').classList.remove('on'); $('cart-ov').classList.remove('on'); document.body.classList.remove('no-scroll'); }

function checkout() {
  const items = S.cart.filter(i => i.storeId===S.store.id);
  if (!items.length) { toast('Your cart is empty'); return; }
  const sym   = S.store.sym;
  const total = items.reduce((s,i) => s+i.price*i.qty, 0);
  const lines = items.map(i => `• ${i.qty}x ${i.name} – ${sym}${(i.price*i.qty).toLocaleString()}`).join('\n');
  const ref   = 'KCB-'+Date.now().toString(36).toUpperCase();
  const msg   = `Hello KCBlendz! I would like to place an order.\n\n${lines}\n\nTotal: ${sym}${total.toLocaleString()}\nStore: ${S.store.name}\nRef: ${ref}\n\nPlease confirm availability and delivery details. Thank you!`;
  window.open(`https://wa.me/${S.store.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  toast('Opening WhatsApp — order sent');
}

/* ── Fly animation ─────────────────────────────────────────── */
function flyAnim(trigger) {
  const from = trigger.getBoundingClientRect();
  const cartBtn = $('cart-btn-el');
  const to   = cartBtn.getBoundingClientRect();
  const dot  = document.createElement('div');
  dot.className = 'fly';
  dot.style.cssText = `left:${from.left+from.width/2-4.5}px;top:${from.top+from.height/2-4.5}px`;
  document.body.appendChild(dot);
  requestAnimationFrame(() => {
    dot.style.transition = 'left .55s var(--smooth),top .55s var(--smooth),opacity .25s .32s,transform .55s';
    dot.style.left  = `${to.left+to.width/2-4.5}px`;
    dot.style.top   = `${to.top+to.height/2-4.5}px`;
    dot.style.opacity = '0'; dot.style.transform='scale(0.2)';
  });
  setTimeout(() => dot.remove(), 640);
  cartBtn.style.transform = 'scale(1.18)';
  setTimeout(() => cartBtn.style.transform='', 230);
}

/* ── Subscriptions ─────────────────────────────────────────── */
function buildSubscriptions() {
  const sub = $('sub-grid');
  if (!sub || S.store.id!=='mauritius') {
    const ss = $('sub-sec'); if(ss) ss.style.display='none';
    return;
  }
  const ss = $('sub-sec'); if(ss) ss.style.display='';
  sub.innerHTML = `
    <div class="scard rv">
      <div class="scard-name">Seed Plan</div>
      <div class="scard-tag">Begin your wellness journey</div>
      <div class="scard-price">540<span class="scard-per"> Rs / month</span></div>
      <div class="scard-save">Save Rs 60 per month</div>
      <div class="scard-div"></div>
      <div class="scard-stats">
        <div class="sstat"><div class="sstat-n">1</div><div class="sstat-l">Smoothie / week</div></div>
        <div class="sstat"><div class="sstat-n">4</div><div class="sstat-l">Per month</div></div>
      </div>
      <div class="scard-perks">
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>Any smoothie from our menu</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>Weekly WhatsApp reminder</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>Flexible scheduling</div>
      </div>
      <button class="scard-cta" onclick="subPlan('Seed Plan',540)">Get Started via WhatsApp</button>
    </div>
    <div class="scard feat rv" style="transition-delay:.1s">
      <div class="scard-badge">Most Popular</div>
      <div class="scard-name">Bloom Plan</div>
      <div class="scard-tag">The perfect wellness balance</div>
      <div class="scard-price">1,020<span class="scard-per"> Rs / month</span></div>
      <div class="scard-save">Save Rs 180 per month</div>
      <div class="scard-div"></div>
      <div class="scard-stats">
        <div class="sstat"><div class="sstat-n">2</div><div class="sstat-l">Smoothies / week</div></div>
        <div class="sstat"><div class="sstat-n">8</div><div class="sstat-l">Per month</div></div>
      </div>
      <div class="scard-perks">
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>Full menu access</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>Priority scheduling</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>1 free wellness shot/month</div>
      </div>
      <button class="scard-cta" onclick="subPlan('Bloom Plan',1020)">Get Started via WhatsApp</button>
    </div>
    <div class="scard rv" style="transition-delay:.2s">
      <div class="scard-name">Flourish Plan</div>
      <div class="scard-tag">Maximum nutrition & savings</div>
      <div class="scard-price">1,440<span class="scard-per"> Rs / month</span></div>
      <div class="scard-save">Save Rs 360 per month</div>
      <div class="scard-div"></div>
      <div class="scard-stats">
        <div class="sstat"><div class="sstat-n">3</div><div class="sstat-l">Smoothies / week</div></div>
        <div class="sstat"><div class="sstat-n">12</div><div class="sstat-l">Per month</div></div>
      </div>
      <div class="scard-perks">
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>All menu access + custom builds</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>VIP priority + dedicated slot</div>
        <div class="sperk"><div class="sperk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>2 free wellness shots/month</div>
      </div>
      <button class="scard-cta" onclick="subPlan('Flourish Plan',1440)">Get Started via WhatsApp</button>
    </div>`;
}

function subPlan(name, price) {
  const sym = S.store.sym;
  const msg = `Hello KCBlendz! I would like to subscribe to the ${name} (${sym}${price}/month).\n\nPlease send me the onboarding details, available delivery days, and payment options. Thank you!`;
  window.open(`https://wa.me/${S.store.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  toast(`${name} — opening WhatsApp`);
}

/* ── Wellness articles ─────────────────────────────────────── */
function buildWellnessArticles() {
  const wg = $('well-grid'); if(!wg) return;
  wg.innerHTML = WELLNESS_ARTICLES.map((a,i) => `
    <div class="wcard" style="transition-delay:${i*80}ms">
      <div class="wvis"><div class="wvis-bg" style="background:${a.grad}" aria-hidden="true"></div></div>
      <div class="wbody">
        <div class="wtag">${a.tag}</div>
        <div class="wtitle">${a.title}</div>
        <p class="wexcerpt">${a.excerpt}</p>
        <div class="wmeta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          ${a.read}
        </div>
      </div>
    </div>`).join('');
}

function buildWellness() {} // placeholder for extra wellness section content

/* ── Builder ───────────────────────────────────────────────── */
let bStep = 0;

function initBuilder() {
  if (S.store.id==='global') {
    const bb = $('builder-banner'); if(bb) bb.style.display='none';
    return;
  }
  const bp  = BASE_PRICE[S.store.id] || 150;
  const sym = S.store.sym;

  // Sizes
  $('bld-sizes').innerHTML = SIZES.map((sz,i) => `
    <div class="szcard${i===0?' on':''}" data-sz="${sz.id}" role="radio"
      aria-checked="${i===0}" tabindex="0"
      onclick="pickSize(this,'${sz.id}')"
      onkeydown="if(event.key==='Enter'||event.key===' ')pickSize(this,'${sz.id}')">
      <div class="szcard-cup">${cupSVG('#2F9B55','#45BF6E','#1B5E35',[44,54,64][i],[56,68,82][i])}</div>
      <div class="szcard-name">${sz.label}</div>
      <div class="szcard-ml">${sz.ml}</div>
      <div class="szcard-px">${sym}${(bp+sz.extra).toLocaleString()}</div>
    </div>`).join('');

  // Fruits
  $('bld-fruits').innerHTML = FRUITS.map(f => `
    <div class="fcard" data-fid="${f.id}" role="checkbox" aria-checked="false" tabindex="0"
      onclick="pickFruit(this,'${f.id}')"
      onkeydown="if(event.key==='Enter'||event.key===' ')pickFruit(this,'${f.id}')">
      <div class="fcard-ck" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>
      </div>
      <div class="fcard-ic" style="background:${hexA(f.c,.20)};border:1px solid ${hexA(f.c,.34)}">${fruitBubble(f.c)}</div>
      <div class="fcard-name">${f.name}</div>
      <div class="fcard-note">${f.note}</div>
    </div>`).join('');

  // Add-ons
  $('bld-addons').innerHTML = ADDONS.map(a => `
    <div class="achip" data-aid="${a.id}" role="checkbox" aria-checked="false" tabindex="0"
      onclick="pickAddon(this,'${a.id}')"
      onkeydown="if(event.key==='Enter'||event.key===' ')pickAddon(this,'${a.id}')">
      <div class="achip-ic">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </div>
      ${a.name}<span class="achip-px">+${sym}${a.px}</span>
    </div>`).join('');

  updBldPrev();
  goStep(0);
}

function openBuilder()  { if(S.store.id==='global'){toast('Custom builder available for smoothie stores');return;} $('bld-ov').classList.add('on'); document.body.classList.add('no-scroll'); }
function closeBuilder() { $('bld-ov').classList.remove('on'); document.body.classList.remove('no-scroll'); }

function goStep(n) {
  bStep = n;
  $$('.bpanel').forEach((p,i) => p.classList.toggle('on', i===n));
  $$('.bstep').forEach((s,i) => { s.classList.remove('cur','done'); if(i===n) s.classList.add('cur'); else if(i<n) s.classList.add('done'); });
  const bk = $('bld-bk'); if(bk) bk.classList.toggle('show', n>0);
  const nx = $('bld-nx'); if(nx){ nx.style.display = n===3?'none':''; nx.disabled = n===1 && S.bld.fruits.length===0; }
  const ad = $('bld-add'); if(ad){ ad.style.display = n===3?'':'none'; ad.disabled = S.bld.fruits.length===0; }
}
function bldNext() { if(bStep<3) goStep(bStep+1); }
function bldBack() { if(bStep>0) goStep(bStep-1); }

function pickSize(el, id) {
  $$('.szcard').forEach(c => { c.classList.remove('on'); c.setAttribute('aria-checked','false'); });
  el.classList.add('on'); el.setAttribute('aria-checked','true');
  S.bld.size = SIZES.find(s => s.id===id);
  updBldPrev();
}
function pickFruit(el, id) {
  if (el.classList.contains('dis')) return;
  const f = FRUITS.find(x => x.id===id); if(!f) return;
  if (el.classList.contains('on')) {
    el.classList.remove('on'); el.setAttribute('aria-checked','false');
    S.bld.fruits = S.bld.fruits.filter(x => x.id!==id);
  } else {
    if (S.bld.fruits.length>=3) { toast('Maximum 3 fruits — remove one first'); return; }
    el.classList.add('on'); el.setAttribute('aria-checked','true');
    S.bld.fruits.push(f);
  }
  $$('.fcard:not(.on)').forEach(c => c.classList.toggle('dis', S.bld.fruits.length>=3));
  $('fruit-ctr').textContent = `${S.bld.fruits.length} / 3 selected`;
  updBldPrev();
  const nx = $('bld-nx'); if(nx) nx.disabled = S.bld.fruits.length===0;
  const ad = $('bld-add'); if(ad) ad.disabled = S.bld.fruits.length===0;
}
function pickBase(el, base) {
  $$('.bcrd').forEach(c => { c.classList.remove('on'); c.setAttribute('aria-checked','false'); });
  el.classList.add('on'); el.setAttribute('aria-checked','true');
  S.bld.base = base; updBldPrev();
}
function pickAddon(el, id) {
  el.classList.toggle('on');
  const a = ADDONS.find(x => x.id===id); if(!a) return;
  if (el.classList.contains('on')) { el.setAttribute('aria-checked','true'); S.bld.addons.push(a); }
  else { el.setAttribute('aria-checked','false'); S.bld.addons = S.bld.addons.filter(x => x.id!==id); }
  updBldPrev();
}

function updBldPrev() {
  const bp  = BASE_PRICE[S.store.id] || 150;
  const sym = S.store?.sym || 'Rs\u00a0';
  const tot = bp + (S.bld.size?.extra||0) + S.bld.addons.reduce((s,a)=>s+a.px,0);
  const name = S.bld.fruits.length ? S.bld.fruits.map(f=>f.name).join(' & ')+' Blend' : 'Your Custom Blend';
  const desc = [S.bld.size?.label, S.bld.fruits.map(f=>f.name).join(', '), S.bld.base==='milk'?'With milk':'Dairy-free', S.bld.addons.map(a=>a.name).join(', ')].filter(Boolean).join(' · ') || 'Select your options above';
  const pn = $('prev-name'); if(pn) pn.textContent = name;
  const pd = $('prev-desc'); if(pd) pd.textContent = desc;
  const pp = $('prev-price'); if(pp) pp.innerHTML = `<span class="bprev-cur">${sym}</span>${tot.toLocaleString()}`;
  const pc = $('prev-cup');
  if (pc) {
    const fc = S.bld.fruits[0];
    pc.innerHTML = cupSVG(fc?fc.c:'#2F9B55', fc?lighten(fc.c,24):'#45BF6E', fc?darken(fc.c,20):'#1B5E35', 70, 88);
    pc.style.transform='scale(1.06)'; setTimeout(()=>{if(pc)pc.style.transform='';},340);
  }
}

function finalBlend() {
  if (!S.bld.fruits.length) { toast('Select at least one fruit to continue'); return; }
  const bp  = BASE_PRICE[S.store.id] || 150;
  const tot = bp + (S.bld.size?.extra||0) + S.bld.addons.reduce((s,a)=>s+a.px,0);
  const fc  = S.bld.fruits[0];
  const item = {
    id:'custom_'+Date.now(), custom:true, storeId:S.store.id,
    name:S.bld.fruits.map(x=>x.name).join(' & ')+' Blend', qty:1, price:tot,
    c:fc.c, cl:lighten(fc.c,24), cd:darken(fc.c,20),
    desc:[S.bld.size?.label, S.bld.fruits.map(f=>f.name).join(', '), S.bld.base==='milk'?'With milk':'Dairy-free', ...S.bld.addons.map(a=>a.name)].filter(Boolean).join(' · ')
  };
  S.cart.push(item);
  persist(); updateCartUI(); closeBuilder(); resetBuilder();
  toast('Custom blend added to cart');
  setTimeout(openCart, 340);
}

function resetBuilder() {
  S.bld = {step:0, size:SIZES[0], fruits:[], base:'milk', addons:[]};
  $$('.szcard').forEach((c,i) => { c.classList.toggle('on',i===0); c.setAttribute('aria-checked',i===0?'true':'false'); });
  $$('.fcard').forEach(c => { c.classList.remove('on','dis'); c.setAttribute('aria-checked','false'); });
  $$('.bcrd').forEach((c,i) => { c.classList.toggle('on',i===0); c.setAttribute('aria-checked',i===0?'true':'false'); });
  $$('.achip').forEach(c => { c.classList.remove('on'); c.setAttribute('aria-checked','false'); });
  const ctr=$('fruit-ctr'); if(ctr) ctr.textContent='0 / 3 selected';
  updBldPrev(); goStep(0);
}

/* ── Contact form ──────────────────────────────────────────── */
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('cf-name')?.value.trim();
  const email= document.getElementById('cf-email')?.value.trim();
  const msg  = document.getElementById('cf-msg')?.value.trim();
  if (!name||!email||!msg) { toast('Please fill in all fields'); return; }
  const wa   = S.store?.wa || '2348024655191';
  const text = `Hello KCBlendz! My name is ${name} (${email}).\n\n${msg}`;
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  e.target.reset();
  toast('Message sent via WhatsApp');
}

/* ── Observer ──────────────────────────────────────────────── */
function setupObserver() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const d = +(e.target.dataset.delay||0);
        setTimeout(() => e.target.classList.add('in'), d);
        obs.unobserve(e.target);
      }
    });
  }, {threshold:.08, rootMargin:'0px 0px -40px 0px'});
  $$('.rv,.wcard,.pcard').forEach((el,i) => { if(!el.dataset.delay) el.dataset.delay=i*55; obs.observe(el); });
}

/* ── Toast ─────────────────────────────────────────────────── */
function toast(msg) {
  const c = $('toasts'); if(!c) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<div class="tic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>${msg}`;
  c.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(()=>t.remove(),320); }, 2700);
}

/* ── Nav helpers ───────────────────────────────────────────── */
function goTo(id) { document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'}); }
