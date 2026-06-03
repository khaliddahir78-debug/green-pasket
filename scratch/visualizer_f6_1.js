ong>.\n    `;\n  }\n  render3DBoxVisualizer();\n}\n\n// Cinematic 3D Box Simulator Engine\nfunction render3DBoxVisualizer() {\n  const glassContainer = document.querySelector('#3d-glass-box-container');\n  if (!glassContainer) return;\n\n  // Clear previous items (keep faces)\n  glassContainer.innerHTML = `\n    <div class=\"glass-box-face front\"></div>\n    <div class=\"glass-box-face back\"></div>\n    <div class=\"glass-box-face left\"></div>\n    <div class=\"glass-box-face right\"></div>\n    <div class=\"glass-box-face top\"></div>\n    <div class=\"glass-box-face bottom\"></div>\n  `;\n\n  // Define emoji pool for 3D box based on diet\n  const dietPools = {\n    vegan: ['🥦', '🥬', '🍎', '🥕', '🍓', '🥑', '🍅', '🥒'],\n    vegetarian: ['🥦', '🥚', '🥛', '🍯', '🥥', '🍓', '🍎', '🌽'],\n    'gluten-free': ['🍎', '🍓', '🥑', '🥚', '🥛', '🍯', '🥕', '🍊'],\n    'high-protein': ['🥜', '🥦', '🥚', '🥛', '🥑', '🥬', '🍌', '🥭']\n  };\n\n  const activeDiet = subscriptionConfig.diet || 'vegetarian';\n  const rawPool = dietPools[activeDiet] || dietPools.vegetarian;\n\n  // Map box size to item count\n  const sizeCounts = { Small: 4, Medium: 6, Large: 8 };\n  const maxItems = sizeCounts[subscriptionConfig.size] || 6;\n\n  // Filter out any items the user has blacklisted (excluded) from their customizations\n  let activePool = rawPool.filter((item, idx) => {\n    // Generate a mock product ID mapping\n    const mockId = idx + 100; \n    return !boxCustomizati
<truncated 16587 bytes>

=========================================
STEP 91 - SOURCE view_file_output - SIZE 1310
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
3418:   }

3419: }

3420: 

3421: // --- CONFIGURATOR UTILITY ---

3422: function updateConfiguratorSummary() {

3423:   const summaryEl = document.querySelector('#configurator-summary');

3424:   if (summaryEl) {

3425:     summaryEl.innerHTML = `

3426:       <strong>Custo