ucts();\n      } else if (tab === 'subscriptions') {\n        if (!activeSubscription) {\n          render3DBoxVisualizer();\n        } else {\n          renderActiveDashboard();\n        }\n      } else if (tab === 'planner') {\n        initPlannerPage();\n      } else if (tab === 'farmers') {\n        initFarmersHub();\n        if (farmersActiveTab === 'growers') {\n          renderFarmersList();\n        } else if (farmersActiveTab === 'map') {\n          renderFarmersMap();\n          renderFarmersRegistry();\n        } else if (farmersActiveTab === 'booking') {\n          initFarmBookingForm();\n          initFarmersSowingTimeline();\n        }\n      } else if (tab === 'blog') {\n        renderBlogList();\n      } else if (tab === 'home') {\n        initHeroAnimation();\n      } else if (tab === 'about') {\n        initAboutPage();\n      }"

=========================================
STEP 115 - SOURCE view_file_output - SIZE 2928
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
2320:           b.classList.remove('active');

2321:         }

2322:       });

2323:       updateConfiguratorSummary();

2324:       document.querySelector('#box-configurator').scrollIntoView({ behavior: 'smooth' });

2325:     });

2326:   });

2327: 

2328:   // Build My Box Action

2329:   const buildBoxCta = document.querySelector('#build-box-cta');

2330:   if (buildBoxCta) {

2331:     buildBoxCta.addEventListener('click', () => {

2332:       const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 };

2333:       const selectedBoxName = `${subscriptionConfig.tier.charAt(0).toUpperCase() + subscriptionConfig.tier.slice(1)} Weekly Box`;

2334:       const price = prices[subscriptionConfig.tier] || 29.99;

2335:       

2336:       addToBasket({

2337:         id: `box-${subscriptionConfig.tier}`,

2338:         name: selectedBoxName,

2339:     