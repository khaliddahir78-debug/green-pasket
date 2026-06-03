function render3DBoxVisualizer() {
  const glassContainer = document.querySelector('#3d-glass-box-container');
  if (!glassContainer) return;

  // Clear previous items (keep faces)
  glassContainer.innerHTML = `
    <div class="glass-box-face front"></div>
    <div class="glass-box-face back"></div>
    <div class="glass-box-face left"></div>
    <div class="glass-box-face right"></div>
    <div class="glass-box-face top"></div>
    <div class="glass-box-face bottom"></div>
  `;

  // Define emoji pool for 3D box based on diet
  const dietPools = {
    vegan: ['🥦', '🥬', '🍎', '🥕', '🍓', '🥑', '🍅', '🥒'],
    vegetarian: ['🥦', '🥚', '🥛', '🍯', '🥥', '🍓', '🍎', '🌽'],
    'gluten-free': ['🍎', '🍓', '🥑', '🥚', '🥛', '🍯', '🥕', '🍊'],
    'high-protein': ['🥜', '🥦', '🥚', '🥛', '🥑', '🥬', '🍌', '🥭']
  };

  const activeDiet = subscriptionConfig.diet || 'vegetarian';
  const rawPool = dietPools[activeDiet] || dietPools.vegetarian;

  // Map box size to item count
  const sizeCounts = { Small: 4, Medium: 6, Large: 8 };
  const maxItems = sizeCounts[subscriptionConfig.size] || 6;

  // Filter out any items the user has blacklisted (excluded) from their customizations
  let activePool = rawPool.filter((item, idx) => {
    // Generate a mock product ID mapping
    const mockId = idx + 100; 
    return !boxCustomizati
