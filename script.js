const analyzerForm = document.getElementById('analyzerForm');
const healthScoreValue = document.getElementById('healthScoreValue');
const meterPercent = document.getElementById('meterPercent');
const progressCircle = document.querySelector('.progress-fg');
const hydrationScore = document.getElementById('hydrationScore');
const acneScore = document.getElementById('acneScore');
const agingScore = document.getElementById('agingScore');
const glowScore = document.getElementById('glowScore');
const productSearch = document.getElementById('productSearch');
const filterBrand = document.getElementById('filterBrand');
const filterSkinType = document.getElementById('filterSkinType');
const filterConcern = document.getElementById('filterConcern');
const filterBudget = document.getElementById('filterBudget');
const sortProducts = document.getElementById('sortProducts');
const productRecommendations = document.getElementById('productRecommendations');
const productGrid = document.getElementById('productGrid');
const compareProductA = document.getElementById('compareProductA');
const compareProductB = document.getElementById('compareProductB');
const compareButton = document.getElementById('compareButton');
const compareResult = document.getElementById('compareResult');
const morningRoutine = document.getElementById('morningRoutine');
const nightRoutine = document.getElementById('nightRoutine');
const downloadMorning = document.getElementById('downloadMorning');
const downloadNight = document.getElementById('downloadNight');
const makeupGenerate = document.getElementById('makeupGenerate');
const makeupTone = document.getElementById('makeupTone');
const makeupSkinType = document.getElementById('makeupSkinType');
const makeupLook = document.getElementById('makeupLook');
const makeupResults = document.getElementById('makeupResults');
const ingredientChips = document.getElementById('ingredientChips');
const ingredientName = document.getElementById('ingredientName');
const ingredientBenefits = document.getElementById('ingredientBenefits');
const ingredientTypes = document.getElementById('ingredientTypes');
const ingredientWarnings = document.getElementById('ingredientWarnings');
const ingredientUsage = document.getElementById('ingredientUsage');
const educationGrid = document.getElementById('educationGrid');
const simulatorTimeline = document.getElementById('simulatorTimeline');
const glowSlider = document.getElementById('glowSlider');
const hydrationSlider = document.getElementById('hydrationSlider');
const textureSlider = document.getElementById('textureSlider');
const acneSlider = document.getElementById('acneSlider');
const simulatorDays = document.getElementById('simulatorDays');
const previewGlow = document.getElementById('previewGlow');
const previewHydration = document.getElementById('previewHydration');
const previewTexture = document.getElementById('previewTexture');
const previewAcne = document.getElementById('previewAcne');
const profileName = document.getElementById('profileName');
const profileScore = document.getElementById('profileScore');
const savedCount = document.getElementById('savedCount');
const scoreHistory = document.getElementById('scoreHistory');
const recommendationHistory = document.getElementById('recommendationHistory');
const resetProfile = document.getElementById('resetProfile');
const goalList = document.getElementById('goalList');
const badgeGrid = document.getElementById('badgeGrid');
const assistantWindow = document.getElementById('assistantWindow');
const assistantForm = document.getElementById('assistantForm');
const assistantInput = document.getElementById('assistantInput');
const exportReport = document.getElementById('exportReport');
const toastContainer = document.getElementById('toastContainer');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');

const circumference = 2 * Math.PI * 98;

const state = JSON.parse(localStorage.getItem('eclatBeautyState')) || {
  scoreHistory: [],
  recommendations: [],
  goals: {
    water: false,
    sunscreen: false,
    nightRoutine: false,
    sleep: false
  },
  badgeProgress: {
    hydrationHero: false,
    ritualMaster: false,
    glowSeeker: false
  }
};

const products = [
  { id: 1, brand: 'L\'Oreal', name: 'Revitalift Glow Serum', category: 'Serum', price: 14, rating: 4.8, ingredients: ['Niacinamide', 'Hyaluronic Acid'], benefits: ['Brightening', 'Hydration'], skinTypes: ['dry', 'normal', 'combination'], concerns: ['aging', 'dullness'], budget: 'midrange' },
  { id: 2, brand: 'Nykaa Naturals', name: 'Hydra Ceramide Moisturizer', category: 'Moisturizer', price: 12, rating: 4.6, ingredients: ['Ceramides', 'Glycerin'], benefits: ['Barrier support', 'Long wear'], skinTypes: ['dry', 'sensitive'], concerns: ['dryness', 'aging'], budget: 'budget' },
  { id: 3, brand: 'Mamaearth', name: 'Oil-Free Acne Gel', category: 'Treatment', price: 10, rating: 4.4, ingredients: ['Salicylic Acid', 'Tea Tree'], benefits: ['Spot control', 'Pore refining'], skinTypes: ['oily', 'combination'], concerns: ['acne'], budget: 'budget' },
  { id: 4, brand: 'Plum', name: 'Vitamin C Brightening Face Wash', category: 'Cleanser', price: 9, rating: 4.5, ingredients: ['Vitamin C', 'Aloe'], benefits: ['Glow', 'Even tone'], skinTypes: ['normal', 'combination'], concerns: ['dullness', 'pigmentation'], budget: 'budget' },
  { id: 5, brand: 'Minimalist', name: 'Hyaluronic Acid Serum', category: 'Serum', price: 13, rating: 4.7, ingredients: ['Hyaluronic Acid'], benefits: ['Hydrating', 'Plumping'], skinTypes: ['dry', 'normal', 'sensitive'], concerns: ['dryness'], budget: 'midrange' },
  { id: 6, brand: 'The Derma Co', name: '24% Niacinamide Serum', category: 'Serum', price: 16, rating: 4.9, ingredients: ['Niacinamide'], benefits: ['Redness', 'Texture'], skinTypes: ['oily', 'combination', 'sensitive'], concerns: ['acne', 'pigmentation'], budget: 'midrange' },
  { id: 7, brand: 'Cetaphil', name: 'Daily Gentle Cleanser', category: 'Cleanser', price: 11, rating: 4.6, ingredients: ['Glycerin'], benefits: ['Calming', 'Hydration'], skinTypes: ['dry', 'sensitive', 'normal'], concerns: ['dryness', 'sensitivity'], budget: 'budget' },
  { id: 8, brand: 'Dot & Key', name: 'Vitamin C Flawless Drops', category: 'Serum', price: 18, rating: 4.5, ingredients: ['Vitamin C'], benefits: ['Brightening', 'Radiance'], skinTypes: ['normal', 'dry', 'combination'], concerns: ['dullness', 'pigmentation'], budget: 'midrange' },
  { id: 9, brand: 'Neutrogena', name: 'Hydro Boost Water Gel', category: 'Moisturizer', price: 15, rating: 4.8, ingredients: ['Hyaluronic Acid'], benefits: ['Lightweight', 'Plumping'], skinTypes: ['oily', 'combination', 'normal'], concerns: ['dryness'], budget: 'midrange' },
  { id: 10, brand: 'L\'Oreal', name: 'Youth Code Eye Cream', category: 'Eye Care', price: 20, rating: 4.4, ingredients: ['Vitamin C'], benefits: ['Firming', 'Brightening'], skinTypes: ['dry', 'normal'], concerns: ['aging'], budget: 'luxury' },
  { id: 11, brand: 'Nykaa Naturals', name: 'Kesar Skin Brightening Mask', category: 'Mask', price: 8, rating: 4.3, ingredients: ['Turmeric'], benefits: ['Radiance', 'Smoothness'], skinTypes: ['all'], concerns: ['dullness'], budget: 'budget' },
  { id: 12, brand: 'Mamaearth', name: 'Bye Bye Blemishes Cream', category: 'Treatment', price: 14, rating: 4.6, ingredients: ['Niacinamide'], benefits: ['Dark spot reduction', 'Glow'], skinTypes: ['all'], concerns: ['pigmentation', 'acne'], budget: 'midrange' },
  { id: 13, brand: 'Plum', name: 'C3 Vitamin C Serum', category: 'Serum', price: 11, rating: 4.5, ingredients: ['Vitamin C'], benefits: ['Tone correction', 'Glow'], skinTypes: ['all'], concerns: ['dullness', 'pigmentation'], budget: 'budget' },
  { id: 14, brand: 'Minimalist', name: 'Retinol Night Serum', category: 'Treatment', price: 19, rating: 4.7, ingredients: ['Retinol'], benefits: ['Renewal', 'Smoothness'], skinTypes: ['normal', 'combination', 'oily'], concerns: ['aging'], budget: 'midrange' },
  { id: 15, brand: 'The Derma Co', name: 'Salicylic Acid Peel', category: 'Treatment', price: 17, rating: 4.4, ingredients: ['Salicylic Acid'], benefits: ['Clear pores', 'Acne control'], skinTypes: ['oily', 'combination'], concerns: ['acne'], budget: 'midrange' },
  { id: 16, brand: 'Cetaphil', name: 'Moisturizer SPF 15', category: 'Sunscreen', price: 12, rating: 4.6, ingredients: ['SPF'], benefits: ['Protection', 'Gentle'], skinTypes: ['dry', 'sensitive', 'normal'], concerns: ['aging', 'dryness'], budget: 'budget' },
  { id: 17, brand: 'Dot & Key', name: 'Glow Mist Toner', category: 'Toner', price: 10, rating: 4.3, ingredients: ['Vitamin C'], benefits: ['Refresh', 'Glow'], skinTypes: ['oily', 'normal', 'combination'], concerns: ['dullness'], budget: 'budget' },
  { id: 18, brand: 'Neutrogena', name: 'Ultra Sheer Sunscreen', category: 'Sunscreen', price: 13, rating: 4.7, ingredients: ['SPF'], benefits: ['Matte finish'], skinTypes: ['oily', 'combination'], concerns: ['aging', 'acne'], budget: 'budget' },
  { id: 19, brand: 'L\'Oreal', name: 'True Match Foundation', category: 'Foundation', price: 22, rating: 4.6, ingredients: ['Pigments'], benefits: ['Buildable', 'Natural finish'], skinTypes: ['all'], concerns: ['dullness'], budget: 'luxury' },
  { id: 20, brand: 'Nykaa Naturals', name: 'Liquid Radiance Primer', category: 'Primer', price: 16, rating: 4.2, ingredients: ['Light diffusers'], benefits: ['Glow', 'Smooth base'], skinTypes: ['all'], concerns: ['dullness'], budget: 'midrange' }
];

const ingredients = {
  'Niacinamide': { benefits: 'Balances oil production, reduces redness, and improves texture.', types: 'Oily, Combination, Sensitive, Normal', warnings: 'Avoid very strong acids at the same time if your skin is sensitive.', usage: 'Apply after cleansing and before moisturizer morning and night.' },
  'Vitamin C': { benefits: 'Brightens tone and protects against environmental stress.', types: 'All skin types', warnings: 'Use sunscreen daily when using vitamin C products.', usage: 'Use in the morning after cleansing and before moisturizer.' },
  'Retinol': { benefits: 'Supports skin renewal and helps smooth fine lines.', types: 'Normal, Combination, Oily', warnings: 'Start slowly and use only at night; sunscreen is essential.', usage: 'Use at night after cleansing and before moisturizer.' },
  'Salicylic Acid': { benefits: 'Clears pores, reduces breakouts, and refines texture.', types: 'Oily, Combination, Acne-prone', warnings: 'Limit to 2-3 times per week to avoid irritation.', usage: 'Use on clean skin and follow with hydration and sunscreen.' },
  'Hyaluronic Acid': { benefits: 'Attracts moisture and plumps skin for a dewy finish.', types: 'All skin types especially Dry', warnings: 'Apply to damp skin and seal with moisturizer.', usage: 'Use morning and night after cleansing.' }
};

const educationCards = [
  { title: 'What causes acne', copy: 'Acne is caused by clogged pores, excess oil, bacteria, and inflammation, with hormones and stress often playing a role.' },
  { title: 'How sunscreen works', copy: 'Sunscreen blocks or absorbs UV rays, protecting skin from damage and preventing premature aging and pigmentation.' },
  { title: 'Dry vs dehydrated skin', copy: 'Dry skin lacks oil, while dehydrated skin lacks water. Both benefit from gentle care and targeted hydration.' },
  { title: 'How retinol works', copy: 'Retinol speeds up cell turnover and supports collagen, improving texture and tone with consistent use.' },
  { title: 'How to layer skincare', copy: 'Layer from lightest to heaviest: cleanser, treatment, hydration, and then sunscreen. This ensures actives absorb effectively.' }
];

const goalsMeta = [
  { id: 'water', label: 'Hydration boost', description: 'Drink 8 glasses of water or more.' },
  { id: 'sunscreen', label: 'Daily SPF', description: 'Apply sunscreen every morning.' },
  { id: 'nightRoutine', label: 'Night ritual', description: 'Follow a consistent night skincare routine.' },
  { id: 'sleep', label: 'Sleep well', description: 'Sleep at least 7 hours nightly.' }
];

const badges = [
  { id: 'hydrationHero', title: 'Hydration Hero', description: 'Complete two daily hydration goals.' },
  { id: 'ritualMaster', title: 'Ritual Master', description: 'Maintain a night routine and three habits.' },
  { id: 'glowSeeker', title: 'Glow Seeker', description: 'Earn three high skin scores over time.' }
];

function generateRoutineSteps(data) {
  const morning = [
    'Cleanse with a gentle formula.',
    'Use a hydrating serum or toner.',
    'Apply moisturizer with SPF.',
    'Finish with a lightweight sunscreen.'
  ];

  const night = [
    'Remove makeup and cleanse thoroughly.',
    'Apply a treatment serum for your concern.',
    'Use a restorative moisturizer.',
    'Consider a sleep mask or repair balm if needed.'
  ];

  if (data.skinConcern === 'acne') {
    morning.splice(1, 0, 'Use salicylic acid cleanser or serum.');
    night.splice(1, 0, 'Apply a spot treatment or niacinamide serum.');
  }

  if (data.skinConcern === 'dryness') {
    morning.splice(1, 0, 'Use hyaluronic acid or nourishing serum.');
    night.splice(1, 0, 'Follow with a richer cream or facial oil.');
  }

  if (data.budget === 'luxury') {
    morning.push('Enjoy a premium finishing mist.');
    night.push('Use a luxurious night cream or balm.');
  }

  return { morning, night };
}

const assistantResponses = {
  acne: 'For acne, use a gentle cleanser, salicylic acid treatment, and lightweight moisturizer. Consistency, patience, and sunscreen are key.',
  pigmentation: 'Vitamin C, niacinamide, and SPF are strong allies for pigmentation. Aim to protect and brighten while supporting your skin barrier.',
  'dry skin': 'Dry skin responds well to hyaluronic acid, ceramides, and richer creams. Apply moisturizer to damp skin for best results.',
  'oily skin': 'Oily skin benefits from gel-based hydration, oil-free sunscreen, and regular gentle exfoliation to keep pores clear.',
  sunscreen: 'Sunscreen prevents UV damage and aging. Use a broad-spectrum formula daily and reapply when needed.'
};

const chartState = {
  skinHealth: [28, 24, 21, 27],
  concernDist: [30, 18, 22, 15, 15],
  routineCompletion: [68, 72, 78, 82, 86, 90],
  ingredientTrend: [72, 58, 65, 80, 55],
  budgetPreference: [23, 47, 30],
  categoryInterest: [28, 19, 24, 16, 13]
};

function saveState() {
  localStorage.setItem('eclatBeautyState', JSON.stringify(state));
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}


function animateMeter(value) {
  const offset = circumference - (circumference * value) / 100;
  progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
  progressCircle.style.strokeDashoffset = offset;
  meterPercent.textContent = value;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function calculateAnalyzer(data) {
  const waterPoints = clamp(data.waterIntake, 0, 10) * 3;
  const sleepPoints = clamp(data.sleepHours, 3, 9) * 4;
  const stressPoints = data.stressLevel === 'low' ? 28 : data.stressLevel === 'medium' ? 18 : 8;
  const concernWeight = data.skinConcern === 'acne' ? 10 : data.skinConcern === 'aging' ? 12 : data.skinConcern === 'dryness' ? 8 : 6;

  const hydration = clamp(34 + waterPoints - (stressPoints / 4), 20, 98);
  const glow = clamp(32 + waterPoints + sleepPoints / 2 - concernWeight + 5, 22, 98);
  const acne = clamp(64 - waterPoints - (data.skinType === 'oily' ? 8 : 3) - (data.skinConcern === 'acne' ? 8 : 0), 8, 96);
  const aging = clamp(30 + concernWeight + (data.age > 40 ? 10 : data.age > 30 ? 6 : 2) - sleepPoints / 4, 10, 96);
  const healthScore = clamp(Math.round((hydration + glow + (100 - acne) + (100 - aging)) / 4), 28, 96);

  return { hydration, glow, acne, aging, healthScore };
}

function updateAnalyzerResults(results) {
  healthScoreValue.textContent = results.healthScore;
  hydrationScore.textContent = results.hydration;
  glowScore.textContent = results.glow;
  acneScore.textContent = results.acne;
  agingScore.textContent = results.aging;
  animateMeter(results.healthScore);
}

function populateBrandFilter() {
  const brands = [...new Set(products.map((product) => product.brand))].sort();
  filterBrand.innerHTML = '<option value="">All brands</option>' + brands.map((brand) => `<option value="${brand}">${brand}</option>`).join('');
}

function renderProducts(items) {
  if (!items.length) {
    productGrid.innerHTML = '<p class="detail-copy">No products match your current filters. Try broadening your search.</p>';
    return;
  }

  productGrid.innerHTML = items.map((product) => `
    <article class="product-card card">
      <div class="product-image">
        ${product.image ? `<img src="${product.image}" alt="${product.name} image" class="product-thumb">` : `<div style="display:flex;align-items:center;justify-content:center;height:160px;color:var(--muted);font-weight:700">${product.brand}</div>`}
      </div>
      <div class="product-body">
        <div class="product-head">
          <div><span class="product-badge">${product.brand}</span></div>
          <strong class="product-price">₹${product.price}</strong>
        </div>
        <h3>${product.name}</h3>
        <p class="product-meta">${product.category} · <span class="stars" role="img" aria-label="${product.rating} out of 5"><span class="filled" style="width:${Math.round((product.rating/5)*100)}%"></span></span> ${product.rating} ★</p>
        <p class="detail-copy">${product.benefits.join(' · ')}</p>
        <div class="product-actions">
          <button class="secondary-btn" data-save="${product.id}">Save</button>
          <button class="secondary-btn" data-compare="${product.id}">Add to compare</button>
        </div>
      </div>
    </article>
  `).join('');
}

function getRecommendedProducts(profile = {}) {
  return products
    .map((product) => {
      let score = product.rating * 10;
      if (profile.skinType && product.skinTypes.includes(profile.skinType)) score += 6;
      if (profile.skinConcern && product.concerns.includes(profile.skinConcern)) score += 7;
      if (profile.budget && product.budget === profile.budget) score += 4;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.product);
}

function renderRecommendations(profile) {
  const picks = getRecommendedProducts(profile);
  productRecommendations.innerHTML = picks
    .map((product) => `
      <article class="product-card card">
        <div class="product-image">
          ${product.image ? `<img src="${product.image}" alt="${product.name} image" class="product-thumb">` : `<div style="display:flex;align-items:center;justify-content:center;height:160px;color:var(--muted);font-weight:700">${product.brand}</div>`}
        </div>
        <div class="product-body">
          <div class="product-head">
            <span class="product-badge">${product.brand}</span>
            <strong class="product-price">₹${product.price}</strong>
          </div>
          <h3>${product.name}</h3>
          <p class="product-meta">${product.category} · <span class="stars" role="img" aria-label="${product.rating} out of 5"><span class="filled" style="width:${Math.round((product.rating/5)*100)}%"></span></span> ${product.rating} ★</p>
          <p class="detail-copy">${product.benefits.join(' · ')}</p>
          <div class="product-actions">
            <button class="secondary-btn" data-save="${product.id}">Save</button>
          </div>
        </div>
      </article>
    `)
    .join('');
}

function showSkeletons(target, rows = 4) {
  target.innerHTML = Array.from({ length: rows })
    .map(() => `<article class="product-card card skeleton-card"><div class="skeleton-line short"></div><div class="skeleton-line"></div><div class="skeleton-line"></div><div class="skeleton-line smaller"></div></article>`)
    .join('');
}

function populateProducts() {
  const query = productSearch.value.trim().toLowerCase();
  const brand = filterBrand.value;
  const skinType = filterSkinType.value;
  const concern = filterConcern.value;
  const budget = filterBudget.value;
  const sort = sortProducts.value;

  // Render product list synchronously for instant UX
  let filtered = products.filter((product) => {
    const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.brand.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    const matchesBrand = !brand || product.brand === brand;
    const matchesSkinType = !skinType || product.skinTypes.includes(skinType) || product.skinTypes.includes('all');
    const matchesConcern = !concern || product.concerns.includes(concern);
    const matchesBudget = !budget || product.budget === budget;
    return matchesQuery && matchesBrand && matchesSkinType && matchesConcern && matchesBudget;
  });

  if (sort === 'priceAsc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'priceDesc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  if (sort === 'recommended') filtered.sort((a, b) => b.rating - a.rating);

  renderProducts(filtered);
}

function populateComparisonOptions() {
  const options = products.map((product) => `<option value="${product.id}">${product.brand} · ${product.name}</option>`).join('');
  compareProductA.innerHTML = '<option value="">Select product A</option>' + options;
  compareProductB.innerHTML = '<option value="">Select product B</option>' + options;
}

function compareProducts() {
  const aId = Number(compareProductA.value);
  const bId = Number(compareProductB.value);
  if (!aId || !bId) {
    showToast('Please select two products to compare.', 'error');
    return;
  }
  if (aId === bId) {
    showToast('Choose two different products for comparison.', 'error');
    return;
  }

  const productA = products.find((item) => item.id === aId);
  const productB = products.find((item) => item.id === bId);
  compareResult.innerHTML = `
    <div class="compare-grid card">
      <div class="compare-column">
        <h4>${productA.brand}</h4>
        <h3>${productA.name}</h3>
        <p>${productA.category}</p>
        <p><strong>₹${productA.price}</strong></p>
        <p>Rating: ${productA.rating} ★</p>
        <p>Benefits: ${productA.benefits.join(', ')}</p>
        <p>Ingredients: ${productA.ingredients.join(', ')}</p>
      </div>
      <div class="compare-column">
        <h4>${productB.brand}</h4>
        <h3>${productB.name}</h3>
        <p>${productB.category}</p>
        <p><strong>₹${productB.price}</strong></p>
        <p>Rating: ${productB.rating} ★</p>
        <p>Benefits: ${productB.benefits.join(', ')}</p>
        <p>Ingredients: ${productB.ingredients.join(', ')}</p>
      </div>
    </div>
  `;
  showToast('Comparison ready.', 'success');
}

function renderRoutine(listElement, steps) {
  listElement.innerHTML = steps.map((step, index) => `<li><strong>Step ${index + 1}:</strong> ${step}</li>`).join('');
}

function downloadRoutine(label, steps) {
  const content = `${label} Routine\n\n` + steps.map((step, index) => `Step ${index + 1}: ${step}`).join('\n');
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${label.replace(/\s+/g, '-')}-Routine.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function showMakeupRecommendations() {
  const tone = makeupTone.value;
  const type = makeupSkinType.value;
  const look = makeupLook.value;
  if (!tone || !type || !look) {
    makeupResults.innerHTML = '<p class="detail-copy">Please select tone, type, and look to generate a makeup edit.</p>';
    return;
  }

  const foundation = `Foundation recommendation for ${tone} tone.`;
  const concealer = 'Creamy concealer to brighten and conceal imperfections.';
  const blush = `A ${look} blush shade for elegant cheek color.`;
  const lipstick = `Matching lipstick for a ${look} finish.`;
  const mascara = 'Lengthening mascara for defined lashes.';

  makeupResults.innerHTML = [
    { title: 'Foundation', value: foundation },
    { title: 'Concealer', value: concealer },
    { title: 'Blush', value: blush },
    { title: 'Lipstick', value: lipstick },
    { title: 'Mascara', value: mascara }
  ].map((item) => `
    <article class="makeup-card card">
      <h3>${item.title}</h3>
      <p class="detail-copy">${item.value}</p>
    </article>
  `).join('');
}

function setIngredientDetail(name) {
  const data = ingredients[name];
  ingredientName.textContent = name;
  ingredientBenefits.textContent = data.benefits;
  ingredientTypes.textContent = data.types;
  ingredientWarnings.textContent = data.warnings;
  ingredientUsage.textContent = data.usage;
}

function renderIngredientChips() {
  ingredientChips.innerHTML = Object.keys(ingredients)
    .map((name, index) => `<button type="button" class="chip ${index === 0 ? 'active' : ''}" data-ingredient="${name}">${name}</button>`)
    .join('');
}

function renderEducation() {
  educationGrid.innerHTML = educationCards.map((card) => `
    <article class="education-card card">
      <h3>${card.title}</h3>
      <p>${card.copy}</p>
    </article>
  `).join('');
}

function updateSimulator() {
  simulatorDays.textContent = `${simulatorTimeline.value} Days`;
  previewGlow.style.width = `${glowSlider.value}%`;
  previewHydration.style.width = `${hydrationSlider.value}%`;
  previewTexture.style.width = `${textureSlider.value}%`;
  previewAcne.style.width = `${acneSlider.value}%`;
}

function renderHistory() {
  scoreHistory.innerHTML = state.scoreHistory.slice(-6).reverse().map((entry) => `<li>${entry.date}: Score ${entry.score}</li>`).join('') || '<li>No scores yet.</li>';
  recommendationHistory.innerHTML = state.recommendations.length ? state.recommendations.slice(-6).reverse().map((item) => `<li>${item.name} · ${item.brand}</li>`).join('') : '<li>No saved recommendations yet.</li>';
}

function renderProfile() {
  profileName.textContent = state.profileName || 'Beauty Enthusiast';
  profileScore.textContent = state.scoreHistory.length ? state.scoreHistory[state.scoreHistory.length - 1].score : '—';
  savedCount.textContent = state.recommendations.length;
}

function renderGoals() {
  goalList.innerHTML = goalsMeta.map((goal) => `
    <li>
      <label>
        <input type="checkbox" class="goal-checkbox" data-goal="${goal.id}" ${state.goals[goal.id] ? 'checked' : ''} />
        <strong>${goal.label}</strong>
      </label>
      <p>${goal.description}</p>
    </li>
  `).join('');
}

function renderBadges() {
  badgeGrid.innerHTML = badges.map((badge) => `
    <li class="badge-item">
      <strong>${badge.title}</strong>
      <p>${badge.description}</p>
      <p><em>${state.badgeProgress[badge.id] ? 'Unlocked' : 'Locked'}</em></p>
    </li>
  `).join('');
}

function updateBadges() {
  const completedCount = Object.values(state.goals).filter(Boolean).length;
  state.badgeProgress.hydrationHero = completedCount >= 2;
  state.badgeProgress.ritualMaster = state.goals.nightRoutine && completedCount >= 3;
  state.badgeProgress.glowSeeker = state.scoreHistory.filter((entry) => entry.score >= 80).length >= 3;
  renderBadges();
}

function appendAssistantMessage(text, sender = 'bot') {
  const message = document.createElement('div');
  message.className = `assistant-msg ${sender}`;
  message.textContent = text;
  assistantWindow.appendChild(message);
  assistantWindow.scrollTop = assistantWindow.scrollHeight;
}

function getAssistantReply(prompt) {
  const normalized = prompt.toLowerCase();
  for (const key in assistantResponses) {
    if (normalized.includes(key)) return assistantResponses[key];
  }
  return 'The assistant recommends consistent SPF, hydration, and a simple routine tailored to your skin type.';
}

function buildChart(canvasId, type, labels, data, colors) {
  const ctx = document.getElementById(canvasId).getContext('2d');
  return new Chart(ctx, {
    type,
    data: {
      labels,
      datasets: [{ data, backgroundColor: colors, borderColor: colors.map((color) => color), borderWidth: 1, hoverOffset: 12, tension: 0.35, fill: false }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: 8 },
      plugins: {
        legend: { labels: { color: '#E7D6FF' }, position: 'bottom' },
        tooltip: { enabled: true, backgroundColor: 'rgba(15,8,40,0.96)', titleColor: '#F6E9FF', bodyColor: '#EDE3FF', borderColor: 'rgba(255,108,223,0.35)', borderWidth: 1 }
      },
      scales: {
        x: { ticks: { color: '#DCC8F5' }, grid: { color: 'rgba(255,255,255,0.06)' }, border: { color: 'rgba(255,255,255,0.10)' } },
        y: { ticks: { color: '#DCC8F5' }, grid: { color: 'rgba(255,255,255,0.06)' }, border: { color: 'rgba(255,255,255,0.10)' } }
      }
    }
  });
}

function buildCharts() {
  buildChart('skinHealthChart', 'doughnut', ['Hydration', 'Glow', 'Acne Control', 'Aging'], chartState.skinHealth, ['#C473FF', '#FF6CDF', '#EEA3FF', '#A970FF']);
  buildChart('concernChart', 'bar', ['Acne', 'Dryness', 'Pigmentation', 'Aging', 'Dullness'], chartState.concernDist, ['#FF6CDF']);
  buildChart('routineChart', 'line', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], chartState.routineCompletion, ['#C473FF']);
  buildChart('ingredientTrendChart', 'line', ['Niacinamide', 'Vitamin C', 'Retinol', 'Hyaluronic Acid', 'Ceramides'], chartState.ingredientTrend, ['#A970FF']);
  buildChart('budgetChart', 'doughnut', ['Budget', 'Mid-range', 'Luxury'], chartState.budgetPreference, ['#C473FF', '#FF6CDF', '#A970FF']);
  buildChart('categoryChart', 'bar', ['Serums', 'Moisturizers', 'Sunscreen', 'Makeup', 'Masks'], chartState.categoryInterest, ['#FF6CDF']);
}

function renderGoalsAndHistory() {
  renderHistory();
  renderProfile();
  renderGoals();
  renderBadges();
}

function initializeApp() {
  populateBrandFilter();
  populateProducts();
  populateComparisonOptions();
  renderRecommendations({ skinType: 'normal', skinConcern: 'dullness', budget: 'midrange' });
  renderEducation();
  renderIngredientChips();
  setIngredientDetail('Niacinamide');
  renderGoalsAndHistory();
  updateSimulator();
  buildCharts();
  renderRoutine(morningRoutine, ['Cleanse with a gentle formula.', 'Apply a hydrating serum.', 'Use moisturizer.', 'Finish with SPF.']);
  renderRoutine(nightRoutine, ['Double cleanse.', 'Apply treatment serum.', 'Apply repair serum.', 'Seal with night moisturizer.']);
  document.body.classList.add('transition-ready');
}

analyzerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = {
    age: Number(document.getElementById('age').value),
    skinType: document.getElementById('skinType').value,
    skinTone: document.getElementById('skinTone').value,
    skinConcern: document.getElementById('skinConcern').value,
    waterIntake: Number(document.getElementById('waterIntake').value),
    sleepHours: Number(document.getElementById('sleepHours').value),
    stressLevel: document.getElementById('stressLevel').value,
    budget: document.getElementById('budgetLevel').value
  };

  // Compute analysis synchronously to avoid blocking UI with overlays
  const results = calculateAnalyzer(data);
  updateAnalyzerResults(results);
  state.scoreHistory.push({ date: new Date().toLocaleDateString(), score: results.healthScore });
  saveState();
  renderGoalsAndHistory();
  renderRecommendations(data);
  const routines = generateRoutineSteps(data);
  renderRoutine(morningRoutine, routines.morning);
  renderRoutine(nightRoutine, routines.night);
  showToast('Beauty analysis complete.', 'success');
});

[productSearch, filterBrand, filterSkinType, filterConcern, filterBudget, sortProducts].forEach((element) => {
  element.addEventListener('input', populateProducts);
});

productGrid.addEventListener('click', (event) => {
  if (event.target.matches('[data-save]')) {
    const id = Number(event.target.dataset.save);
    const product = products.find((item) => item.id === id);
    if (product && !state.recommendations.some((item) => item.id === id)) {
      state.recommendations.push(product);
      saveState();
      renderGoalsAndHistory();
      showToast('Product saved to your dashboard.', 'success');
    }
  }
  if (event.target.matches('[data-compare]')) {
    const id = Number(event.target.dataset.compare);
    if (!compareProductA.value) {
      compareProductA.value = id;
    } else if (!compareProductB.value) {
      compareProductB.value = id;
    }
    showToast('Product added for comparison.', 'success');
  }
});

productRecommendations.addEventListener('click', (event) => {
  if (event.target.matches('[data-save]')) {
    const id = Number(event.target.dataset.save);
    const product = products.find((item) => item.id === id);
    if (product && !state.recommendations.some((item) => item.id === id)) {
      state.recommendations.push(product);
      saveState();
      renderGoalsAndHistory();
      showToast('Recommended product saved.', 'success');
    }
  }
});

downloadMorning.addEventListener('click', () => {
  const steps = Array.from(morningRoutine.querySelectorAll('li')).map((li) => li.textContent);
  downloadRoutine('Morning', steps);
});

downloadNight.addEventListener('click', () => {
  const steps = Array.from(nightRoutine.querySelectorAll('li')).map((li) => li.textContent);
  downloadRoutine('Night', steps);
});

makeupGenerate.addEventListener('click', showMakeupRecommendations);

ingredientChips.addEventListener('click', (event) => {
  if (event.target.matches('[data-ingredient]')) {
    ingredientChips.querySelectorAll('.chip').forEach((chip) => chip.classList.remove('active'));
    event.target.classList.add('active');
    setIngredientDetail(event.target.dataset.ingredient);
  }
});

[simulatorTimeline, glowSlider, hydrationSlider, textureSlider, acneSlider].forEach((element) => {
  element.addEventListener('input', updateSimulator);
});

resetProfile.addEventListener('click', () => {
  state.scoreHistory = [];
  state.recommendations = [];
  state.goals = { water: false, sunscreen: false, nightRoutine: false, sleep: false };
  state.badgeProgress = { hydrationHero: false, ritualMaster: false, glowSeeker: false };
  saveState();
  renderGoalsAndHistory();
  showToast('Your profile has been reset.', 'success');
});

goalList.addEventListener('change', (event) => {
  if (event.target.matches('.goal-checkbox')) {
    const goal = event.target.dataset.goal;
    state.goals[goal] = event.target.checked;
    saveState();
    updateBadges();
  }
});

assistantForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const prompt = assistantInput.value.trim();
  if (!prompt) return;
  appendAssistantMessage(prompt, 'user');
  assistantInput.value = '';
  setTimeout(() => {
    appendAssistantMessage(getAssistantReply(prompt), 'bot');
  }, 450);
});

compareButton.addEventListener('click', compareProducts);

exportReport.addEventListener('click', () => window.print());

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(scrollY / height) * 100}%`;
  backToTop.classList.toggle('hidden', scrollY < 600);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section').forEach((section) => observer.observe(section));

window.addEventListener('load', initializeApp);
