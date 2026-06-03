render3DBoxVisualizer();
}

// Cinematic 3D Box Simulator Engine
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
  }