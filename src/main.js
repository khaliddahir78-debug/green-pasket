import './style.css';

// --- MOCK DATABASE ---
const PRODUCTS = [
  // Category: fruits & vegetables (Fresh Produce) - 8 items
  { id: 1, name: 'Organic Red Apples', category: 'Fresh Produce', price: 4.49, desc: 'Crisp, sweet, and hand-picked from Sunroot orchards.', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1kg' },
  { id: 2, name: 'Organic Bananas', category: 'Fresh Produce', price: 2.99, desc: 'Sweet, energy-dense certified organic bananas.', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '1 bunch' },
  { id: 3, name: 'Organic Strawberries', category: 'Fresh Produce', price: 6.99, desc: 'Sweet and juicy pesticide-free garden fresh strawberries.', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'seasonal', grade: 'premium', unit: '400g' },
  { id: 4, name: 'Organic Heirloom Tomatoes', category: 'Fresh Produce', price: 5.99, desc: 'Perfectly vine-ripened, colorful garden tomatoes.', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '500g' },
  { id: 5, name: 'Organic Cucumbers', category: 'Fresh Produce', price: 2.49, desc: 'Crisp, hydrating cucumbers grown with pure rain water.', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '3-pack' },
  { id: 6, name: 'Organic Baby Spinach', category: 'Fresh Produce', price: 3.49, desc: 'Pre-washed, tender green leaves loaded with vitamins.', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '200g' },
  { id: 7, name: 'Organic Carrots', category: 'Fresh Produce', price: 1.99, desc: 'Crunchy, sweet roots pulled fresh from local fields.', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '1kg' },
  { id: 8, name: 'Organic Broccoli', category: 'Fresh Produce', price: 3.99, desc: 'Fresh green florets, rich in fiber and antioxidants.', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '500g' },

  // Category: Organic Pantry - 8 items
  { id: 9, name: 'Extra Virgin Olive Oil', category: 'Organic Pantry', price: 14.99, desc: 'First cold press organic olives from sustainable groves.', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '500ml' },
  { id: 10, name: 'Raw Wildflower Honey', category: 'Organic Pantry', price: 8.99, desc: 'Unfiltered, pure honey from organic bee sanctuaries.', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'limited harvest', grade: 'premium', unit: '350g' },
  { id: 11, name: 'Organic Brown Rice', category: 'Organic Pantry', price: 4.49, desc: 'Nutrient-rich, unpolished long grain organic rice.', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'gluten-free', availability: 'in stock', grade: 'standard', unit: '1kg' },
  { id: 12, name: 'Organic Rolled Oats', category: 'Organic Pantry', price: 3.99, desc: 'Whole grain organic oats perfect for a healthy breakfast.', image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '750g' },
  { id: 13, name: 'Organic Penne Pasta', category: 'Organic Pantry', price: 2.99, desc: 'Italian semolina organic pasta, bronze cut for sauce grip.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '500g' },
  { id: 14, name: 'Organic Tomato Sauce', category: 'Organic Pantry', price: 3.49, desc: 'Simmered organic vine tomatoes with fresh basil.', image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '400g' },
  { id: 15, name: 'Organic Green Lentils', category: 'Organic Pantry', price: 3.79, desc: 'High-fiber, organic lentils ideal for stews and salads.', image: 'https://images.unsplash.com/photo-1533241242790-a27bf7d29c31?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'gluten-free', availability: 'in stock', grade: 'budget', unit: '500g' },
  { id: 16, name: 'Organic Chickpeas', category: 'Organic Pantry', price: 2.49, desc: 'Plump organic garbanzo beans, perfect for homemade hummus.', image: 'https://images.unsplash.com/photo-1547058886-d3c52a92a549?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '400g' },

  // Category: Dairy Alternatives - 4 items
  { id: 17, name: 'Organic Almond Milk', category: 'Dairy Alternatives', price: 4.29, desc: 'Creamy unsweetened milk pressed from organic raw almonds.', image: 'https://images.unsplash.com/photo-1568651341772-97210bc6f827?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1L' },
  { id: 18, name: 'Organic Oat Milk', category: 'Dairy Alternatives', price: 3.99, desc: 'Smooth, naturally sweet barista-grade organic oat milk.', image: 'https://images.unsplash.com/photo-1553456558-aff63285bdd1?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1L' },
  { id: 19, name: 'Coconut Yogurt', category: 'Dairy Alternatives', price: 5.49, desc: 'Rich probiotic yogurt fermented from organic coconut cream.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '450g' },
  { id: 20, name: 'Vegan Cheese Alternative', category: 'Dairy Alternatives', price: 6.29, desc: 'Coconut oil and starch-based cheddar shreds, melts perfectly.', image: 'https://images.unsplash.com/photo-1552763405-1749f42234f8?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '200g' },

  // Category: Healthy Snacks - 6 items
  { id: 21, name: 'Organic Crispy Granola', category: 'Healthy Snacks', price: 6.49, desc: 'Baked organic oats, pumpkin seeds, and wildflower honey.', image: 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'in stock', grade: 'standard', unit: '400g' },
  { id: 22, name: 'Organic Mixed Nuts', category: 'Healthy Snacks', price: 8.99, desc: 'Premium mix of almonds, cashews, and walnuts.', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '250g' },
  { id: 23, name: 'Dried Mango Slices', category: 'Healthy Snacks', price: 5.99, desc: 'Chewy unsweetened mango strips dried under solar ovens.', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '150g' },
  { id: 24, name: 'Protein Energy Bites', category: 'Healthy Snacks', price: 7.49, desc: 'Date-based balls packed with organic pea protein.', image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'high-protein', availability: 'in stock', grade: 'premium', unit: '6-pack' },
  { id: 25, name: 'Dark Chocolate Almonds', category: 'Healthy Snacks', price: 6.99, desc: 'Roasted organic almonds coated in 70% dark chocolate.', image: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegetarian', availability: 'in stock', grade: 'standard', unit: '200g' },
  { id: 26, name: 'Baked Apple Chips', category: 'Healthy Snacks', price: 4.99, desc: 'Dehydrated sweet apple slices with a pinch of cinnamon.', image: 'https://images.unsplash.com/photo-1594911774802-8822a707caff?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '100g' },

  // Category: Meal Kits - 6 items
  { id: 27, name: 'Mediterranean Veggie Kit', category: 'Meal Kits', price: 14.99, desc: 'All ingredients needed for organic Greek salad & quinoa bowls.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'gluten-free', availability: 'in stock', grade: 'standard', unit: '2 servings' },
  { id: 28, name: 'Organic Pasta Dinner Kit', category: 'Meal Kits', price: 12.99, desc: 'Bronze-cut penne, basil marinara sauce, and organic garlic herbs.', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '2 servings' },
  { id: 29, name: 'Vegan Curry Kit', category: 'Meal Kits', price: 16.99, desc: 'Rich coconut curry paste, jasmine rice, and seasonal greens.', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '2 servings' },
  { id: 30, name: 'High-Protein Salad Kit', category: 'Meal Kits', price: 13.99, desc: 'Organic chickpeas, seeds, spinach, and high-protein hemp seed dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'high-protein', availability: 'in stock', grade: 'standard', unit: '2 servings' },
  { id: 31, name: 'Family Vegetable Soup Kit', category: 'Meal Kits', price: 15.99, desc: 'Chopped organic carrots, celery, onion, lentils, and broth mix.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '4 servings' },
  { id: 32, name: 'Student Quick Stir-Fry Kit', category: 'Meal Kits', price: 9.99, desc: 'Organic noodles, sliced carrots, green cabbage, and mild soy sauce.', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '1 serving' },

  // Category: Weekly Boxes - 6 items
  { id: 33, name: 'Single Weekly Box', category: 'Weekly Boxes', price: 29.99, desc: 'A custom selection of seasonal fruits, greens, and basics for one.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'subscription eligible', grade: 'standard', unit: 'Weekly Box' },
  { id: 34, name: 'Family Organic Box', category: 'Weekly Boxes', price: 49.99, desc: 'Generous box of organic greens, pantry staples, and fresh seasonal harvest.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'subscription eligible', grade: 'premium', unit: 'Weekly Box' },
  { id: 35, name: 'Student Healthy Box', category: 'Weekly Boxes', price: 19.99, desc: 'Affordable selection of easy-cooking veggies, oats, and snacks.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'subscription eligible', grade: 'budget', unit: 'Weekly Box' },
  { id: 36, name: 'Fitness Protein Box', category: 'Weekly Boxes', price: 39.99, desc: 'Features organic spinach, mixed nuts, lentils, and energy bites.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'high-protein', availability: 'subscription eligible', grade: 'standard', unit: 'Weekly Box' },
  { id: 37, name: 'Seasonal Harvest Box', category: 'Weekly Boxes', price: 34.99, desc: 'Purely local farms peak-season fruits and vegetables selection.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'subscription eligible', grade: 'standard', unit: 'Weekly Box' },
  { id: 38, name: 'Custom Organic Box', category: 'Weekly Boxes', price: 44.99, desc: 'Fully tailorable box configured to your specific diet choices.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'subscription eligible', grade: 'premium', unit: 'Weekly Box' }
];

const ARTICLES = [
  { id: 1, title: 'How to Start Eating Organic Without Overspending', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80', summary: 'Eating clean does not have to be expensive. Learn how seasonal selections and planning save budgets.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'May 28, 2026', claps: 48, comments: [{ name: 'Sarah M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', text: 'This was incredibly helpful! The tips on rolled oats and lentils really cut my food bill down.', time: '2 days ago' }, { name: 'David K.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', text: 'Sticking to seasonal organic items has been a game-changer for my family budget. Highly recommend this post!', time: '1 day ago' }], paragraphs: ['Choosing organic food is a powerful step toward clean eating and supporting sustainable agriculture.', 'First, focus on buying seasonal organic fruits and organic vegetables.', 'Second, build your meals around organic pantry staples.', 'Finally, use our smart shopping assistant to receive personalized grocery recommendations.'] },
  { id: 2, title: 'What Should Be Inside a Weekly Organic Food Box?', tag: 'Subscription Guides', time: '5 min read', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', summary: 'Understanding the anatomy of a balanced seasonal produce box for families and fitness goals.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'May 25, 2026', claps: 74, comments: [{ name: 'Chloe R.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80', text: 'Love the breakdown! The 60-20-20 rule makes total sense.', time: '4 days ago' }], paragraphs: ['A weekly organic box is more than just a grocery delivery; it is a carefully planned selection of nutrition.', 'A premium box should contain roughly 60% fresh vegetables and greens, 20% seasonal fruits, and 20% healthy snacks or pantry essentials.', 'For fitness enthusiasts, the box should feature high-protein options.', 'Our smart meal planner makes it simple to integrate these ingredients.'] },
  { id: 3, title: 'Seasonal Organic Vegetables: What to Buy This Month', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80', summary: 'Discover the peak harvest fresh produce available right now from our farm partners.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'June 01, 2026', claps: 92, comments: [{ name: 'Liam P.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', text: 'Super fresh harvest updates are amazing.', time: '5 hours ago' }], paragraphs: ['Eating in harmony with the seasons ensures the highest nutritional value and the best flavor.', 'This month, local farmers are harvesting crisp carrots, baby spinach, and organic broccoli.', 'For warmer climates, organic tomatoes and cucumbers are ripening on the vines.', 'Keep an eye on our freshness alerts.'] },
  { id: 4, title: 'Organic Food vs. Regular Food: What Customers Should Know', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80', summary: 'Demystifying organic certification, transparent sourcing, and sustainable packaging.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'May 20, 2026', claps: 110, comments: [{ name: 'Nate T.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80', text: 'The soil-health aspect of organic growing is so often overlooked.', time: '1 week ago' }], paragraphs: ['The debate between organic and conventional groceries involves more than just nutrition.', 'Certified organic food is grown without synthetic fertilizers, chemical pesticides, or genetic modifications.', 'Transparent sourcing is critical.', 'Furthermore, our eco-friendly, sustainable packaging ensures that your healthy food delivery does not leave a trail of plastic waste.'] },
  { id: 5, title: '5 Easy Organic Meal Ideas for Busy Students', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', summary: 'Quick, nutritious meal suggestions using affordable organic groceries and meal kits.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'May 18, 2026', claps: 35, comments: [], paragraphs: ['College life is fast, and budget limits often push students toward low-quality fast food. However, student healthy food choices are simple to prepare when using basic organic meal kits.', 'Idea 1: Savory Lentil Bowls.', 'Idea 2: Oatmeal Fruit Cups.', 'Idea 3: Veggie Stir Fry.', 'Use our smart shopping assistant to receive personalized recommendations based on student budgets.'] },
  { id: 6, title: 'How We Choose Our Farm Partners', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80', summary: 'A look inside our strict audit process for local growers, soils, and sustainable packaging.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'May 15, 2026', claps: 88, comments: [{ name: 'Emma L.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80', text: 'This transparency is exactly why I chose GreenBasket.', time: '2 weeks ago' }], paragraphs: ['At GreenBasket, we do not buy from mystery warehouses.', 'Every local farmer in our network undergoes detailed soil and water testing.', 'We also prioritize sustainable packaging models and carbon-neutral transit.', 'Choosing GreenBasket supports local growers who care about soil health and biodiversity.'] },
  { id: 7, title: 'Why Organic Soil Health Matters More Than You Think', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1592402271842-b06253457f58?auto=format&fit=crop&w=600&q=80', summary: 'The quality of your food is determined directly by the health of the soil in which it grows.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'May 10, 2026', claps: 52, comments: [], paragraphs: ['Healthy organic food starts deep within the earth.', 'Unlike standard farming which treats soil as a static medium to hold chemical fertilizers, organic farmers prioritize soil structure.', 'Choosing certified organic produce protects this rich underground ecology.'] },
  { id: 8, title: 'The Ultimate Guide to Storing Leafy Greens', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80', summary: 'Prevent spinach and lettuce from wilting with these highly effective storage strategies.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'May 08, 2026', claps: 41, comments: [{ name: 'Nate T.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80', text: 'Washing early was my mistake.', time: 'Yesterday' }], paragraphs: ['Leafy greens are loaded with active vitamins, but their high water content makes them prone to wilting.', 'The secret is simple: humidity control.', 'Never wash your greens until you are ready to prepare them.'] },
  { id: 9, title: '10 Quick Healthy College Lunches', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', summary: 'Easy-to-pack, highly nutritious lunches that busy students can whip up in ten minutes.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'May 05, 2026', claps: 32, comments: [], paragraphs: ['Being a student usually means balancing demanding schedules with tight budgets.', 'Try simple Mediterranean wrap combinations.', 'Another quick meal prep option is pre-cooking grains.'] },
  { id: 10, title: 'Decoding Labels: Natural vs. Organic', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80', summary: 'Do not be fooled by marketing words. Learn the legal differences behind grocery labels.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'May 03, 2026', claps: 65, comments: [], paragraphs: ['Strolling through grocery store aisles can be confusing.', 'The word "Natural" is widely unregulated.', 'In contrast, "Certified Organic" is legally audited.'] },
  { id: 11, title: 'How to Meal Prep for a High-Protein Vegan Diet', tag: 'Subscription Guides', time: '6 min read', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80', summary: 'A structured meal prepping template to hit protein targets entirely on organic plant-based ingredients.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'April 30, 2026', claps: 77, comments: [], paragraphs: ['Hitting high-protein targets on a vegan diet is highly achievable without relying on heavy artificial supplements.', 'Lentils, chickpeas, chia seeds, and leafy greens offer natural, easily absorbed protein building blocks.', 'A subscription box makes it simple to automate organic sourcing.'] },
  { id: 12, title: 'Sustainable Farming: Regenerative Practices', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80', summary: 'Go beyond sustainability. Discover how regenerative growers rebuild healthy ecosystems.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'April 28, 2026', claps: 83, comments: [], paragraphs: ['Regenerative agriculture works in harmony with natural cycles to capture carbon, retain rainfall, and stimulate soil biodiversity.', 'Key methods include cover cropping, zero-till planting, and integrated natural composting.', 'GreenBasket partner orchards practice soil-regeneration farming.'] },
  { id: 13, title: 'Is Organic Honey Really Different?', tag: 'Organic Science', time: '4 min read', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', summary: 'Demystifying wildflower honey sourcing, organic bee habitats, and pure filtration.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'April 25, 2026', claps: 59, comments: [], paragraphs: ['Honey seems simple, but its purity depends heavily on the chemical exposure of the hive.', 'Organic wildflower honey comes from bee colonies located in large pesticide-free regions.', 'Organic filtration retains natural pollen and minerals.'] },
  { id: 14, title: 'Affordable Superfoods Already at Home', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80', summary: 'Forget expensive powder packets. These affordable grocery staples pack powerful wellness gains.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'April 22, 2026', claps: 68, comments: [], paragraphs: ['Premium lifestyle blogs push expensive seeds and green powders, but healthy eating should be simple.', 'Lentils are rich in fiber and iron.', 'Organic rolled oats and baby spinach are other low-cost, nutrient-dense powerhouses.'] },
  { id: 15, title: 'Spring Harvest: What is Ripening Now', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', summary: 'A quick tour of the sweet, crisp fresh crops coming out of local fields this season.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'April 19, 2026', claps: 47, comments: [], paragraphs: ['Spring brings a beautiful wave of green harvest as local fields wake up.', 'Crisp organic broccoli, peas, and radishes are at their peak sweetness.', 'Letting seasonal yields shape your weekly grocery choices ensures the highest level of flavor.'] },
  { id: 16, title: 'Healthy Cooking 101: Cooking Oils', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80', summary: 'From smoke points to extraction methods, find the best certified organic oil for your kitchen.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'April 17, 2026', claps: 71, comments: [], paragraphs: ['Not all cooking oils are built equally.', 'Extra virgin olive oil is perfect for cold dressings.', 'For hot stir-fries, organic coconut oil provides stable structures.'] },
  { id: 17, title: 'Perfect Gym Recovery Snack Basket', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80', summary: 'Fuel your active body with organic carbohydrates, proteins, and minerals post-workout.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'April 14, 2026', claps: 53, comments: [], paragraphs: ['Fitness goals require clean nutrition.', 'A recovery snack should combine quick-absorbing sugars from organic bananas with plant proteins.', 'Pre-packaging your post-workout snack baskets saves time.'] },
  { id: 18, title: 'From Farm to Door: Food Miles Explored', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1534723452188-6d2c607737bb?auto=format&fit=crop&w=600&q=80', summary: 'The carbon impact of grocery transit and how carbon-neutral routes decrease emission levels.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'April 12, 2026', claps: 79, comments: [], paragraphs: ['Most store-bought groceries travel thousands of miles before reaching your plate.', 'GreenBasket operates on local sourcing, shortening supply routes.', 'Combining green transit routes with nearby orchards guarantees fresh delivery.'] },
  { id: 19, title: 'Our Move to 100% Eco-Friendly Packing', tag: 'Sourcing Standards', time: '4 min read', image: 'https://images.unsplash.com/photo-1609842942123-ec5c28fa5eed?auto=format&fit=crop&w=600&q=80', summary: 'How biodegradable crates and cellulose wraps eliminate plastic waste from transit.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'April 09, 2026', claps: 95, comments: [], paragraphs: ['Providing healthy food delivery is only half the journey.', 'We pack produce inside biodegradable paper molds, organic mesh sleeves, and compostable cellulose wraps.', 'Ditching disposable containers ensures your clean lifestyle avoids leaving a trace.'] },
  { id: 20, title: 'The History of Organic Farming Movements', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80', summary: 'A look back at the pioneers who rejected chemical agricultural trends in the mid-20th century.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'April 06, 2026', claps: 61, comments: [], paragraphs: ['Chemical agricultural expansion after WWII promised quick yields but carried massive concerns.', 'Pioneering agronomists noticed these threats early and pushed back.', 'Understanding these history roots underscores that organic eating is not a modern fad.'] },
  { id: 21, title: 'Winter Warmers: Nutritious Organic Soups', tag: 'Seasonal Eating', time: '4 min read', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', summary: 'Satisfying, high-fiber soups using root vegetables and lentils to warm cold winter nights.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'April 03, 2026', claps: 50, comments: [], paragraphs: ['When temperatures drop, warm soups made of fresh seasonal produce provide cozy, highly digestible comfort.', 'Blend seasonal carrots, sweet onions, and red lentils for a nutrient-dense soup.', 'Soup prep is also highly budget-friendly.'] },
  { id: 22, title: 'Kitchen Counter Herbs Grow Guide', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80', summary: 'Grow organic basil, mint, and rosemary on your windowsill with simple household care.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'March 30, 2026', claps: 84, comments: [], paragraphs: ['Window herb growing is a beautiful, aromatic way to add fresh, pesticide-free flavor.', 'Basil and mint thrive under indirect sunlight.', 'Harvesting fresh sprigs right from your kitchen counter ensures zero packaging waste.'] },
  { id: 23, title: 'Why We Avoid Synthetic Preservatives', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', summary: 'The science behind industrial shelf-stabilizers and how fresh meal kits safeguard clean eating.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'March 28, 2026', claps: 73, comments: [], paragraphs: ['Supermarket meal kits rely on heavy chemical stabilizers.', 'These chemical additions can irritate digestive systems.', 'GreenBasket relies on direct, fresh farm delivery to protect your health.'] },
  { id: 24, title: '5 Pantry Staples That Save College Budgets', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80', summary: 'Stock these five certified organic ingredients to cook versatile, high-nutrition college meals.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'March 25, 2026', claps: 66, comments: [], paragraphs: ['College life is fast, and fast food is easy.', 'Grains like brown rice and rolled oats offer energy-dense breakfast and dinner bases.', 'Combine them with green lentils and wildflower honey.'] },
  { id: 25, title: 'Crop Rotation and Biodiversity Benefits', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1506484381205-f7945653044d?auto=format&fit=crop&w=600&q=80', summary: 'The biological reasons behind field rotations and how they prevent agricultural pests naturally.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'March 22, 2026', claps: 89, comments: [], paragraphs: ['Supermarket farming relies on monoculture fields.', 'Organic farming cycles crops naturally.', 'This biodiverse soil cycle disrupts pest lifecycles.'] },
  { id: 26, title: 'The Benefits of CSA Cooperatives', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80', summary: 'Discover how shared agricultural risk builds stable local farmer economies and healthy harvests.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'March 19, 2026', claps: 91, comments: [], paragraphs: ['Community Supported Agriculture (CSA) creates a direct bond between growers and households.', 'Subscribing early provides growers with the capital needed for seeds.', 'In return, families receive direct access to peak-season crops.'] },
  { id: 27, title: 'Summer Refreshers: Cold-Pressed Organic Drinks', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', summary: 'Hydrating, low-sugar organic blends using cucumber, strawberries, and windows mint.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'March 16, 2026', claps: 55, comments: [], paragraphs: ['Warm summer weather calls for crisp, cold beverages.', 'Blend seasonal strawberries, cucumbers, and windows mint for a refreshing sugar-free drink.', 'Cold-pressing preserves active enzymes and vitamins.'] },
  { id: 28, title: 'Why Organic Tomatoes Taste Sweeter', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80', summary: 'Discover the chemical reasons why organic farming yields intense vegetable flavor profiles.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'March 14, 2026', claps: 97, comments: [], paragraphs: ['Everyone agrees: vine-ripened organic tomatoes carry intense, savory sweetness.', 'Conventional farming pumps crops with water to increase weight.', 'Organic farming emphasizes rich compost.'] },
  { id: 29, title: 'Reduce Food Waste in a Small Household', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80', summary: 'Five practical kitchen techniques to save food from going bad and maximize your budget.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'March 11, 2026', claps: 70, comments: [], paragraphs: ['A third of global food production is thrown away.', 'Try simple freezing routines.', 'Use smart meal planning to align grocery items.'] },
  { id: 30, title: 'Guide to Organic Window Fermentations', tag: 'Seasonal Eating', time: '4 min read', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80', summary: 'A simple tutorial to ferment sauerkraut and pickles safely on your kitchen counter.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'March 08, 2026', claps: 78, comments: [], paragraphs: ['Fermentation is an ancient preservation method.', 'Sauerkraut requires only organic cabbage and raw sea salt.', 'Windowsill fermentation is a rewarding, clean process.'] },
  { id: 31, title: 'The Psychology of Mindful Clean Eating', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80', summary: 'Explore how slow, attentive dining builds positive digestive states and culinary appreciation.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'March 05, 2026', claps: 85, comments: [], paragraphs: ['Eating healthy is about more than just matching calories.', 'Slowing down, turning off digital screens, and appreciating farm sourcing transforms daily dining.', 'Attentive eating signals relaxation to our nervous systems.'] },
  { id: 32, title: 'Gluten-Free Oats: What Celiac Readers Should Know', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1515003844-109fcf41d22b?auto=format&fit=crop&w=600&q=80', summary: 'Unveiling cross-contamination risks and the legal difference behind clean oat standards.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'March 02, 2026', claps: 44, comments: [], paragraphs: ['Oats are naturally gluten-free grains, yet conventional harvesting machinery frequently handles wheat.', 'This shared sorting chain causes micro-contamination.', 'Certified organic gluten-free oats rely on dedicated fields.'] },
  { id: 33, title: 'The Rise of Plant-Based Burger Kits', tag: 'Subscription Guides', time: '4 min read', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', summary: 'Discover how meal kits make wholesome, plant-based burger creations simple for fast home meals.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'Feb 28, 2026', claps: 59, comments: [], paragraphs: ['Tired of processed fast-food patties?', 'Mix brown lentils, pumpkin seeds, and organic spices.', 'Our plant-based meal kits arrive pre-portioned.'] },
  { id: 34, title: 'Pantry Spices That Fight Inflammation', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1623855244697-5d8fbe9c7892?auto=format&fit=crop&w=600&q=80', summary: 'From active curcumins to gingerols, unlock the anti-inflammatory science inside your herb jars.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Feb 25, 2026', claps: 81, comments: [], paragraphs: ['Window sill herbs and pantry spices carry powerful medicinal values.', 'Turmeric contains active curcumins.', 'Adding black pepper significantly aids curcumin absorption.'] },
  { id: 35, title: 'Apple Orchard Audits: Organic Standards', tag: 'Sourcing Standards', time: '4 min read', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', summary: 'Soil tests, orchard isolation distances, and insect control networks explained.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'Feb 22, 2026', claps: 67, comments: [], paragraphs: ['Certified organic apple growers undergo strict, multi-year farm audits.', 'Orchards require active isolation boundaries.', 'Growers rely on natural beneficial insects.'] },
  { id: 36, title: 'The Sourcing Behind Ethical Bananas', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80', summary: 'A look inside fair-trade contracts, soil protection, and packaging transparency.', author: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'GreenBasket Farm Coordinator' }, date: 'Feb 19, 2026', claps: 72, comments: [], paragraphs: ['Bananas are everyday staples, yet conventional imports carry high rates of chemical treatment.', 'GreenBasket enforces strict fair-trade farm contracts.', 'Sourcing bananas from certified, agro-forestry farms preserves local soil biology.'] },
  { id: 37, title: 'Why Strawberries Top Pesticide Lists', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', summary: 'The biological structure that absorbs chemicals and why organic berries are critical for clean diets.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Feb 16, 2026', claps: 104, comments: [], paragraphs: ['Unlike fruits protected by heavy skins, strawberries carry external seeds.', 'Conventional strawberry farming sprays crops heavily.', 'Choosing organic strawberries completely eliminates this chemical risk.'] },
  { id: 38, title: 'Hydration Hacks: The Power of Cucumbers', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=600&q=80', summary: 'With 95% water content, cucumbers offer essential minerals and silica for healthy skin.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Feb 13, 2026', claps: 49, comments: [], paragraphs: ['Staying hydrated requires more than drinking water.', 'Cucumbers carry 95% moisture combined with silica and active skin-supporting antioxidants.', 'Slice fresh organic cucumbers with peel intact.'] },
  { id: 39, title: 'Antioxidants Explored: Green Broccoli', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80', summary: 'The cancer-preventative science of sulforaphanes and how light steaming protects active compounds.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Feb 10, 2026', claps: 88, comments: [], paragraphs: ['Broccoli is a nutritional champion carrying active sulforaphanes.', 'Boiling broccoli destroys these delicate compounds.', 'Certified organic broccoli yields higher levels of mineral density.'] },
  { id: 40, title: 'Dairy Alternatives: Fermented Coconut Yogurt', tag: 'Subscription Guides', time: '4 min read', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', summary: 'Smooth, creamy probiotics without standard milk allergy or gut discomfort.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Feb 07, 2026', claps: 61, comments: [], paragraphs: ['Many shoppers suffer from dairy sensitivities.', 'Fermented coconut yogurt contains active plant probiotics.', 'Organic coconut yogurt avoids standard chemical stabilizers.'] },
  { id: 41, title: 'Vegan Cheese: Cashews Mimic Dairy Melt', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1552763405-1749f42234f8?auto=format&fit=crop&w=600&q=80', summary: 'The biochemical magic behind plant fats, starch structures, and dynamic baking melt.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Feb 04, 2026', claps: 79, comments: [], paragraphs: ['Conventional vegan cheese alternatives use cheap oils and starches.', 'Artisanal organic vegan cheese relies on fermented cashew bases.', 'Adding plant starches gives cashew cheese its stable elastic structure.'] },
  { id: 42, title: 'Energy Granola: Smart Carbohydrates', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?auto=format&fit=crop&w=600&q=80', summary: 'Baked organic grains, pumpkin seeds, and wildflower honey to fuel athletic performance.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Feb 01, 2026', claps: 50, comments: [], paragraphs: ['Gym workouts require slow-release energy.', 'Homemade organic granola combines oats, chia seeds, and raw honey.', 'Pair granola with plant milks.'] },
  { id: 43, title: 'Brain Foods: Why Nuts Keep Focus Sharp', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', summary: 'Unveiling the brain-boosting power of omega-3 fats inside raw cashews and walnuts.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Jan 28, 2026', claps: 68, comments: [], paragraphs: ['Studying for exams demands long hours of cognitive focus.', 'Walnuts carry rich omega-3 essential fatty acids.', 'Ditch artificial candies; snacking on organic mixed nuts provides continuous, calm focus.'] },
  { id: 44, title: 'Window Microgreens: Harvest in 7 Days', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1533622486952-3a34a7e9d6bab?auto=format&fit=crop&w=600&q=80', summary: 'Grow tiny vegetable shoots packed with 40x more nutrients than mature leaves.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'Jan 25, 2026', claps: 87, comments: [], paragraphs: ['Microgreens are young seedling crops.', 'Sow organic seeds in shallow windowsill containers.', 'In exactly one week, harvest nutrient-dense greens.'] },
  { id: 45, title: 'Mindful Food Plating: Immersive Dining', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', summary: 'How visual plating and food aesthetics actively improve digestive response and appetite.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Jan 22, 2026', claps: 74, comments: [], paragraphs: ['Digestion begins in the eyes.', 'Organizing colors, shapes, and textures on a plate signals safety.', 'Practicing mindful food presentation creates calm dining moments.'] },
  { id: 46, title: 'Dark Chocolate Power: Organic Cocoa', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?auto=format&fit=crop&w=600&q=80', summary: 'The science behind cacao flavonoids and how organic beans protect active antioxidants.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Jan 19, 2026', claps: 92, comments: [], paragraphs: ['Cocoa is one of nature’s richest sources of active flavonoids.', 'Conventional dark chocolate undergoes chemical processing.', 'Certified organic, cold-processed dark chocolate preserves natural structures.'] },
  { id: 47, title: 'Dehydrated Fruit Snacks vs. Fruit Bars', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1594911774802-8822a707caff?auto=format&fit=crop&w=600&q=80', summary: 'Decoding supermarket labels: why raw dehydrated apples avoid hidden cane sugars.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Jan 16, 2026', claps: 55, comments: [], paragraphs: ['Commercial fruit bars claim to be 100% natural, yet they are packed with concentrated fruit syrups.', 'Simple dehydrated organic apple chips completely avoid added sugars.', 'Dehydrated fruit snacks offer quick, low-calorie energy boosts.'] },
  { id: 48, title: 'Lavender: Natural Pest Deterrence', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1505252585461-04db1ebb846d?auto=format&fit=crop&w=600&q=80', summary: 'Discover how biodiverse partner orchards utilize aromatic lavender instead of synthetic chemical sprays.', author: { name: 'Julian Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Agronomist & Farmer Partner' }, date: 'Jan 12, 2026', claps: 81, comments: [], paragraphs: ['Industrial farms dump chemicals across fields to kill insect populations.', 'Our partner gardens grow aromatic lavender alongside fruit crops.', 'Sourcing orchards that prioritize biodiversity ensures your clean fruits support healthy, organic farms.'] },
  { id: 49, title: 'Kitchen Ergonomics: Fresh Prep Stations', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80', summary: 'Organize your kitchen boards, wash bowls, and storage containers for seamless dinner prep.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Jan 09, 2026', claps: 63, comments: [], paragraphs: ['Cluttered kitchens cause high stress.', 'Structure prep stations systematically.', 'Organized kitchen ergonomics speeds up food preparation.'] },
  { id: 50, title: 'Sustainable Curries: Wholesome Dinners', tag: 'Student Healthy Foods', time: '5 min read', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=600&q=80', summary: 'Simmer organic chickpea curries loaded with vitamins, plant proteins, and warm spices.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Jan 06, 2026', claps: 96, comments: [], paragraphs: ['Warm curries made with seasonal greens and legumes offer rich plant proteins.', 'Blend chickpeas, organic coconut cream, and spices.', 'Curry prepping is simple and packs beautifully.'] }
];

const FARMERS = [
  { 
    id: 1, 
    name: 'Green Valley Farm', 
    location: 'Green Valley, Local County', 
    type: 'Leafy Greens & Roots', 
    cert: 'USDA Certified Organic', 
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80', 
    story: 'Led by the Miller family, Green Valley has practiced soil-regeneration farming for over 25 years. They supply our organic spinach, baby greens, and root carrots.',
    x: 32,
    y: 40,
    acres: 120,
    soilRating: 9.8,
    pesticideFreeYears: 25,
    foundingYear: 2001,
    distance: 14.5,
    productIds: [5, 6, 7, 8],
    highlights: ['Microbial-rich compost piles', 'Zero-till biological seedbeds', 'Rainwater collection tanks', 'Natural clover buffer rows']
  },
  { 
    id: 2, 
    name: 'Sunroot Organic Fields', 
    location: 'Sunny Hills, Local Region', 
    type: 'Seasonal Fresh Fruits', 
    cert: 'USDA & State Certified', 
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80', 
    story: 'Specialists in heirloom apples, seasonal berries, and strawberries. Sunroot relies on natural crop rotation and ladybugs for natural pest control.',
    x: 68,
    y: 28,
    acres: 240,
    soilRating: 9.6,
    pesticideFreeYears: 18,
    foundingYear: 2008,
    distance: 28.2,
    productIds: [1, 3, 4],
    highlights: ['Biodiverse apple orchards', 'Ladybug releasing station', 'Solar-powered crop driers', 'Recycled biological mulch layers']
  },
  { 
    id: 3, 
    name: 'Pure Harvest Garden', 
    location: 'Highland Valley', 
    type: 'Organic Herbs & Honey', 
    cert: 'Certified Bee-Friendly', 
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80', 
    story: 'Pure Harvest provides raw honeycomb wildflower honey. Their hives sit surrounded by pesticide-free organic lavender and clover fields.',
    x: 18,
    y: 72,
    acres: 45,
    soilRating: 9.9,
    pesticideFreeYears: 12,
    foundingYear: 2014,
    distance: 8.7,
    productIds: [10, 14, 22],
    highlights: ['Certified bee sanctuaries', 'Highland wildflower meadows', 'Zero-chemical honey press', 'Organic lavender insect borders']
  },
  { 
    id: 4, 
    name: 'EcoDairy Cooperative', 
    location: 'East Meadow Lands', 
    type: 'Dairy Alternatives', 
    cert: 'Certified Organic Network', 
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80', 
    story: 'A small cooperative of local dairy-free producers who extract fresh almond and oat milks, avoiding all artificial thickening agents.',
    x: 82,
    y: 65,
    acres: 160,
    soilRating: 9.4,
    pesticideFreeYears: 15,
    foundingYear: 2011,
    distance: 34.0,
    productIds: [17, 18, 19, 20],
    highlights: ['Pesticide-free almond groves', 'Zero-additive steam extractors', 'Water-recycling processing system', 'Organic compost soil binders']
  }
];

const FAQS = [
  { q: 'Where do you deliver?', a: 'We currently deliver to the greater metropolitan area, covering all central districts and select suburbs. Enter your postal code at checkout to confirm delivery availability for your zone.' },
  { q: 'How do I cancel my weekly subscription box?', a: 'You can cancel or pause your weekly box subscription at any time directly through your account dashboard. Ensure changes are made at least 48 hours before your scheduled delivery day.' },
  { q: 'Are your products fully certified organic?', a: 'Yes! All our products are certified organic. We display our USDA Organic and Local Organic Partner certifications clearly on all product pages.' },
  { q: 'How do you guarantee freshness?', a: 'Our automated inventory freshness alerts notify our team before stock reaches maturity, ensuring only the freshest farm produce is sent to you. Our freshness guarantee covers a full refund if your items do not arrive crisp and perfect.' },
  { q: 'How do AI meal suggestions work?', a: 'Our smart meal assistant suggests products and recipes based on your preferred diet, budget, and weekly needs. AI meal and product suggestions are provided for general lifestyle support only; they are not medical or dietary treatment advice. Always check product labels and consult a professional if you have allergies or specific health needs.' },
  { q: 'What is your return and refund policy?', a: 'If you are unsatisfied with any product, contact us within 24 hours of delivery. We will issue a full replacement or refund to your store credit, no questions asked.' },
  { q: 'How do you secure payment?', a: 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.' }
];

// --- APP STATE ---
let currentTab = 'home';
let basket = [];
let shopFilters = {
  category: 'all',
  diet: 'all',
  origin: 'all',
  price: 'all',
  availability: 'all',
  search: ''
};
let blogFilters = {
  tag: 'all',
  search: ''
};
let subscriptionConfig = {
  tier: 'family',
  frequency: 'weekly',
  diet: 'vegetarian',
  day: 'Saturday',
  size: 'Medium'
};
let selectedProductForModal = null;
let selectedArticleForModal = null;

// --- FARMERS APP STATE ---
let farmersActiveTab = 'growers';
let farmersSearch = '';
let selectedFarmerForModal = null;
let sowingSeason = 'spring';
let farmersBookingPass = null;


// --- RENDER FUNCTION ---
function renderApp() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <!-- HEADER -->
    <header>
      <div class="container header-container">
        <button class="logo-link" data-tab="home" aria-label="Go to Home" style="font-family: var(--font-headings); font-weight: 800; font-size: 2.2rem; color: var(--color-primary);">
          GreenBasket
        </button>
        
        <nav>
          <ul class="nav-desktop">
            <li><button class="nav-link ${currentTab === 'shop' ? 'active' : ''}" data-tab="shop">Shop</button></li>
            <li><button class="nav-link ${currentTab === 'subscriptions' ? 'active' : ''}" data-tab="subscriptions">Subscriptions</button></li>
            <li><button class="nav-link ${currentTab === 'planner' ? 'active' : ''}" data-tab="planner">AI Planner</button></li>
            <li><button class="nav-link ${currentTab === 'farmers' ? 'active' : ''}" data-tab="farmers">Farmers</button></li>
            <li><button class="nav-link ${currentTab === 'about' ? 'active' : ''}" data-tab="about">About</button></li>
            <li><button class="nav-link ${currentTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button></li>
          </ul>
        </nav>
        
        <div class="header-actions" style="display: flex; align-items: center; gap: 20px;">
          <button class="basket-btn" aria-label="View shopping basket" style="display: flex; align-items: center; color: var(--color-text-dark); position: relative; border: none; background: transparent; cursor: pointer;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px;">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span class="basket-badge">${basket.reduce((total, item) => total + item.quantity, 0)}</span>
          </button>
          
          <button class="btn btn-primary" data-tab="subscriptions" style="border-radius: 50px; font-weight: 700; padding: 10px 24px;">Build My Box</button>
          
          <button class="menu-toggle" aria-label="Toggle Navigation Menu">
            <svg viewBox="0 0 24 24">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- MOBILE DRAWER -->
      <ul class="nav-mobile">
        <li><button class="nav-mobile-link ${currentTab === 'shop' ? 'active' : ''}" data-tab="shop">Shop</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'subscriptions' ? 'active' : ''}" data-tab="subscriptions">Subscriptions</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'planner' ? 'active' : ''}" data-tab="planner">AI Planner</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'farmers' ? 'active' : ''}" data-tab="farmers">Farmers</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'about' ? 'active' : ''}" data-tab="about">About</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button></li>
      </ul>
    </header>

    <!-- MAIN CONTENT -->
    <main class="container">
      
      <!-- 1. HOME PAGE -->
      <section id="home-page" class="page-section ${currentTab === 'home' ? 'active' : ''}">
        <!-- SCROLL-DRIVEN HERO EXPANSION -->
        <div class="scroll-expand-container">
          <div class="scroll-expand-sticky">
            <!-- Background Image -->
            <div class="scroll-expand-bg" style="background-image: url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80');"></div>
            <div class="scroll-expand-bg-overlay"></div>
            
            <!-- Split Title Text -->
            <div class="scroll-expand-title-container">
              <h1 class="scroll-expand-title scroll-expand-title-left">GREEN</h1>
              <h1 class="scroll-expand-title scroll-expand-title-right">BASKET</h1>
            </div>

            <!-- Centered Media Card -->
            <div class="scroll-expand-card">
              <img src="/hero-basket.png" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80';" alt="Fresh Organic Vegetables" class="scroll-expand-media">
              <div class="scroll-expand-media-overlay"></div>
            </div>

            <!-- Content Overlay that fades/slides up at the end of expansion -->
            <div class="scroll-expand-content">
              <div class="hero-eyebrow-expand">Certified Organic &bull; Local Farm Delivery</div>
              <h2 class="hero-title-expand">Fresh organic food delivered to your door</h2>
              <p class="hero-subtitle-expand">Shop certified organic groceries, seasonal farm products, and healthy weekly boxes selected for your lifestyle.</p>
              <div class="hero-ctas-expand">
                <button class="btn btn-primary btn-primary-expand" data-tab="shop">Shop Organic Products</button>
                <button class="btn btn-secondary btn-secondary-expand" data-tab="subscriptions">Build My Weekly Box</button>
              </div>
            </div>
          </div>
        </div>

        <div class="trust-bar scroll-reveal">
          <div class="trust-item">
            <svg viewBox="0 0 24 24" style="width:20px;height:20px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/></svg>
            Certified Organic
          </div>
          <div class="trust-item">
            <svg viewBox="0 0 24 24" style="width:20px;height:20px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/></svg>
            Local Farm Partners
          </div>
          <div class="trust-item">
            <svg viewBox="0 0 24 24" style="width:20px;height:20px;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/></svg>
            Freshness Guarantee
          </div>
          <div class="trust-item">
            <svg viewBox="0 0 24 24" style="width:20px;height:20px;"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor"/></svg>
            Secure Payment
          </div>
        </div>

        <!-- FEATURED CATEGORIES -->
        <div class="section-header">
          <h2>Featured Categories</h2>
          <p>Explore our premium categories of fresh, certified organic food products delivered right to your home.</p>
        </div>
        
        <div class="categories-grid">
          <div class="category-card scroll-reveal" data-delay="1" data-category-filter="Fresh Produce">
            <div class="category-card-icon">🥦</div>
            <h3>Fresh Produce</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Organic fresh crops.</p>
          </div>
          <div class="category-card scroll-reveal" data-delay="2" data-category-filter="Organic Pantry">
            <div class="category-card-icon">🍯</div>
            <h3>Organic Pantry</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Everyday baking & grains.</p>
          </div>
          <div class="category-card scroll-reveal" data-delay="3" data-category-filter="Dairy Alternatives">
            <div class="category-card-icon">🥛</div>
            <h3>Dairy Alternatives</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Milk & yogurt options.</p>
          </div>
          <div class="category-card scroll-reveal" data-delay="4" data-category-filter="Healthy Snacks">
            <div class="category-card-icon">🥜</div>
            <h3>Healthy Snacks</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Guilt-free nut bars.</p>
          </div>
          <div class="category-card scroll-reveal" data-delay="5" data-category-filter="Meal Kits">
            <div class="category-card-icon">🥗</div>
            <h3>Meal Kits</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Simple organic recipe kits.</p>
          </div>
          <div class="category-card scroll-reveal" data-delay="6" data-category-filter="Weekly Boxes">
            <div class="category-card-icon">📦</div>
            <h3>Weekly Boxes</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Pre-planned weekly boxes.</p>
          </div>
        </div>

        <!-- AI FEATURE BLOCK -->
        <div class="ai-feature-block scroll-reveal">
          <div class="ai-feature-content">
            <span class="ai-badge">AI Assistant</span>
            <h3>Need help choosing your weekly basket?</h3>
            <p>Our smart meal assistant suggests products and recipes based on your diet, budget, and weekly needs. Eat clean without the stress.</p>
            <button class="btn btn-primary" data-tab="planner">Try AI Meal Planner</button>
          </div>
          <div class="ai-feature-graphic" style="text-align: center;">
            <span style="font-size: 80px;">🤖</span>
          </div>
        </div>

        <!-- FARM SOURCING BLOCK -->
        <div class="sourcing-block scroll-reveal">
          <div class="sourcing-text">
            <h2>Transparent Farm Sourcing</h2>
            <p>We work with selected farms and suppliers that follow organic growing standards and transparent sourcing practices. Know exactly who grows your food, how it was raised, and why it fits our quality guarantee.</p>
            <button class="btn btn-secondary" data-tab="farmers">Learn About Our Farmers</button>
          </div>
          <div class="sourcing-graphic" style="text-align: center;">
            <span style="font-size: 80px;">🚜</span>
          </div>
        </div>
      </section>

      <!-- 2. SHOP PAGE -->
      <section id="shop-page" class="page-section ${currentTab === 'shop' ? 'active' : ''}">
        <div class="section-header">
          <h2>Shop Certified Organic Products</h2>
          <p>Fresh organic groceries, pantry staples, dairy alternatives, meal kits, and subscription boxes sourced from trusted local farmers.</p>
        </div>

        <div class="shop-container">
          <aside class="shop-filters-sidebar">
            <div class="search-bar-container">
              <label for="shop-search" class="filter-title" style="display: block; margin-bottom: 6px;">Search</label>
              <input type="text" id="shop-search" class="search-input" placeholder="Search products...">
            </div>

            <!-- Category -->
            <div class="filter-group">
              <h4 class="filter-title">Category</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-category" value="all" checked> All Categories</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Fresh Produce"> Fresh Produce</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Organic Pantry"> Organic Pantry</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Dairy Alternatives"> Dairy Alternatives</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Healthy Snacks"> Healthy Snacks</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Meal Kits"> Meal Kits</label>
                <label class="filter-label"><input type="radio" name="filter-category" value="Weekly Boxes"> Weekly Boxes</label>
              </div>
            </div>

            <!-- Diet -->
            <div class="filter-group">
              <h4 class="filter-title">Diet Preference</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-diet" value="all" checked> Any Diet</label>
                <label class="filter-label"><input type="radio" name="filter-diet" value="vegan"> Vegan</label>
                <label class="filter-label"><input type="radio" name="filter-diet" value="vegetarian"> Vegetarian</label>
                <label class="filter-label"><input type="radio" name="filter-diet" value="gluten-free"> Gluten-Free</label>
                <label class="filter-label"><input type="radio" name="filter-diet" value="high-protein"> High Protein</label>
              </div>
            </div>

            <!-- Origin -->
            <div class="filter-group">
              <h4 class="filter-title">Origin</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-origin" value="all" checked> Any Origin</label>
                <label class="filter-label"><input type="radio" name="filter-origin" value="local farms"> Local Farms</label>
                <label class="filter-label"><input type="radio" name="filter-origin" value="imported organic"> Imported Organic</label>
              </div>
            </div>

            <!-- Price -->
            <div class="filter-group">
              <h4 class="filter-title">Price Tier</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-price" value="all" checked> All Tiers</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="budget"> Budget Friendly</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="standard"> Standard</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="premium"> Premium Choice</label>
              </div>
            </div>

            <!-- Availability -->
            <div class="filter-group">
              <h4 class="filter-title">Availability</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-availability" value="all" checked> Any Availability</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="in stock"> In Stock</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="seasonal"> Seasonal</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="limited harvest"> Limited Harvest</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="subscription eligible"> Subscription Box</label>
              </div>
            </div>
          </aside>

          <!-- Product Grid Area -->
          <div class="products-grid-container" style="width: 100%;">
            <div class="products-grid" id="shop-products-grid">
              <!-- Rendered via JS -->
            </div>
          </div>
        </div>
      </section>

      <!-- 3. SUBSCRIPTION BOXES PAGE -->
      <section id="subscriptions-page" class="page-section ${currentTab === 'subscriptions' ? 'active' : ''}">
        <div class="section-header">
          <h2>Weekly Organic Subscription Boxes</h2>
          <p>Choose a weekly box and let us do the planning. Pick your box size, diet preference, and delivery schedule. We prepare a fresh selection of organic products based on seasonal availability and your selected needs.</p>
        </div>

        <div class="subscription-grid">
          <!-- Student Box -->
          <div class="sub-card" data-box="student">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Student Healthy Box</h3>
              <p class="sub-card-price">$19.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Affordable clean eating for busy student lives.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 Fresh carrots, oats, spinach</li>
              <li>🥜 Healthy nuts & pantry basics</li>
              <li>🌾 Affordable student quick meals</li>
              <li>🚚 Standard delivery inclusion</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="student">Select Student Box</button>
          </div>

          <!-- Single Box -->
          <div class="sub-card" data-box="single">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Single Weekly Box</h3>
              <p class="sub-card-price">$29.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Perfect organic variety for single households.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 6kg Fresh Produce variety</li>
              <li>🍯 Organic raw wildflower honey</li>
              <li>🥛 Plant-based almond/oat milk</li>
              <li>🚚 Priority local delivery</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="single">Select Single Box</button>
          </div>

          <!-- Family Box -->
          <div class="sub-card popular" data-box="family">
            <span class="popular-badge">Most Popular</span>
            <div class="sub-card-header">
              <h3 class="sub-card-title">Family Organic Box</h3>
              <p class="sub-card-price">$49.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Abundant organic food for the whole household.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 12kg Fresh Produce basket</li>
              <li>🍯 Honey, Olive oil, Pantry grains</li>
              <li>🥛 Coconut yogurt & pasta dinners</li>
              <li>🚚 Carbon-neutral route assistance</li>
            </ul>
            <button class="btn btn-primary sub-card-cta" data-select-box="family">Select Family Box</button>
          </div>

          <!-- Fitness Box -->
          <div class="sub-card" data-box="fitness">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Fitness Protein Box</h3>
              <p class="sub-card-price">$39.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">High-protein, low-sugar organic items.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥜 High-protein energy bites</li>
              <li>🥦 Spinach, broccoli, lentils</li>
              <li>🌾 Brown rice & oats staples</li>
              <li>🚚 Express delivery schedule</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="fitness">Select Fitness Box</button>
          </div>
        </div>

        <!-- Custom Box Configurator -->
        <div class="sub-configurator" id="box-configurator">
          <h3 style="text-align: center; margin-bottom: var(--spacing-lg);">Customize Your Delivery Schedule</h3>
          
          <div class="config-form-group">
            <span class="config-label">Selected Box Plan</span>
            <div class="config-options" id="config-tier-options">
              <button class="config-btn-select" data-tier="student">Student Healthy Box</button>
              <button class="config-btn-select" data-tier="single">Single Weekly Box</button>
              <button class="config-btn-select active" data-tier="family">Family Organic Box</button>
              <button class="config-btn-select" data-tier="fitness">Fitness Protein Box</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Box Size</span>
            <div class="config-options" id="config-size-options">
              <button class="config-btn-select" data-size="Small">Small (Single)</button>
              <button class="config-btn-select active" data-size="Medium">Medium (Regular)</button>
              <button class="config-btn-select" data-size="Large">Large (Family)</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Delivery Frequency</span>
            <div class="config-options" id="config-freq-options">
              <button class="config-btn-select active" data-freq="weekly">Weekly</button>
              <button class="config-btn-select" data-freq="biweekly">Every 2 Weeks</button>
              <button class="config-btn-select" data-freq="monthly">Monthly</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Dietary Preference</span>
            <div class="config-options" id="config-diet-options">
              <button class="config-btn-select" data-diet="vegan">Vegan</button>
              <button class="config-btn-select active" data-diet="vegetarian">Vegetarian</button>
              <button class="config-btn-select" data-diet="gluten-free">Gluten-Free</button>
              <button class="config-btn-select" data-diet="high-protein">High Protein</button>
            </div>
          </div>

          <div class="config-form-group">
            <label class="config-label" for="config-delivery-day">Delivery Day Choice</label>
            <select id="config-delivery-day" class="config-select-native">
              <option value="Monday">Monday Morning</option>
              <option value="Wednesday">Wednesday Afternoon</option>
              <option value="Friday">Friday Afternoon</option>
              <option value="Saturday" selected>Saturday Morning</option>
            </select>
          </div>

          <!-- Interactive Summary Generated -->
          <div style="background-color: var(--color-bg-cream); border: 1px solid var(--color-sage); border-radius: var(--border-radius-md); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);" id="configurator-summary">
            <strong>Custom Plan Summary:</strong> Selected <strong>Family Organic Box</strong> (Medium Size), delivered <strong>weekly</strong> on <strong>Saturdays</strong>. Preferred Diet: <strong>Vegetarian</strong>.
          </div>

          <div style="text-align: center;">
            <button class="btn btn-primary" id="build-box-cta">Build My Weekly Box</button>
            <div id="sub-success-message"></div>
          </div>
        </div>
      </section>

      <!-- 4. AI MEAL PLANNER PAGE -->
      <section id="planner-page" class="page-section ${currentTab === 'planner' ? 'active' : ''}">
        <div class="section-header">
          <h2>AI Meal Planner & Personalized Suggestions</h2>
          <p>Our smart meal planner helps you build a weekly basket based on your food preferences, budget, and lifestyle. It can suggest breakfast, lunch, dinner, and snack ideas, then connect those ideas to products available in our shop.</p>
        </div>

        <div class="planner-layout">
          <div class="planner-form-card">
            <h3 style="margin-bottom: var(--spacing-md); color: var(--color-primary);">Configure Preferences</h3>
            
            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-diet">Diet Preference</label>
              <select id="planner-diet" class="planner-select">
                <option value="vegan">Vegan</option>
                <option value="vegetarian" selected>Vegetarian</option>
                <option value="gluten-free">Gluten-Free</option>
                <option value="high-protein">High-Protein</option>
                <option value="low-sugar">Low-Sugar</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-meals">Meals per Day</label>
              <select id="planner-meals" class="planner-select">
                <option value="2">2 meals + 1 snack</option>
                <option value="3" selected>3 meals + 1 snack</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-budget">Weekly Budget Target</label>
              <select id="planner-budget" class="planner-select">
                <option value="budget">Budget Friendly (~$30)</option>
                <option value="standard" selected>Standard (~$50)</option>
                <option value="premium">Premium (~$80)</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-allergies">Allergies (if any)</label>
              <input type="text" id="planner-allergies" class="planner-input" placeholder="e.g. peanuts, dairy, soy">
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-goal">Lifestyle Goal</label>
              <select id="planner-goal" class="planner-select">
                <option value="clean-eating" selected>Clean Eating & Wellness</option>
                <option value="weight-loss">Weight Management</option>
                <option value="fitness">Active Strength & Fitness</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-category">Preferred Product Category</label>
              <select id="planner-category" class="planner-select">
                <option value="Fresh Produce" selected>Fresh Produce</option>
                <option value="Organic Pantry">Organic Pantry</option>
                <option value="Dairy Alternatives">Dairy Alternatives</option>
                <option value="Healthy Snacks">Healthy Snacks</option>
                <option value="Meal Kits">Meal Kits</option>
              </select>
            </div>

            <button class="btn btn-primary" id="generate-plan-btn" style="width: 100%; margin-top: var(--spacing-sm);">Generate Recommendations</button>
          </div>

          <div class="planner-output-card">
            <div class="planner-disclaimer">
              <strong>Important AI Disclaimer:</strong> AI meal and product suggestions are provided for general lifestyle support only. They are not medical or dietary treatment advice. Customers with allergies, medical conditions, or specific health needs should check product labels carefully and consult a qualified professional when necessary.
            </div>
            
            <div id="planner-results-area" class="planner-output-empty">
              <span style="font-size: 48px;">🥗</span>
              <p style="margin-top: 10px;">Select your options and click "Generate Recommendations" to view realistic suggestions connected to our inventory.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. OUR FARMERS PAGE -->
      <section id="farmers-page" class="page-section ${currentTab === 'farmers' ? 'active' : ''}">
        <!-- Glassmorphic Sub-Navigation Hub -->
        <nav class="about-subnav" aria-label="Farmers Hub Navigation" style="margin-bottom: var(--spacing-lg);">
          <button class="about-nav-btn ${farmersActiveTab === 'growers' ? 'active' : ''}" data-farmers-tab="growers">
            <span>🌱</span> Live Growers
          </button>
          <button class="about-nav-btn ${farmersActiveTab === 'map' ? 'active' : ''}" data-farmers-tab="map">
            <span>🗺️</span> Sourcing Map & Registry
          </button>
          <button class="about-nav-btn ${farmersActiveTab === 'booking' ? 'active' : ''}" data-farmers-tab="booking">
            <span>📅</span> Visit Booking & Calendar
          </button>
        </nav>

        <!-- Live Statistics Counter Grid -->
        <div class="farmers-stats-grid scroll-reveal" style="margin-bottom: var(--spacing-xl);">
          <div class="promise-card-3d tilt-3d" style="padding: var(--spacing-md); text-align: center;">
            <div class="promise-icon-3d" style="font-size: 2rem; margin-bottom: 4px;">🚜</div>
            <h3 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 2px;">4 Partners</h3>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0;">Cooperative Farms</p>
          </div>
          <div class="promise-card-3d tilt-3d" style="padding: var(--spacing-md); text-align: center;">
            <div class="promise-icon-3d" style="font-size: 2rem; margin-bottom: 4px;">📐</div>
            <h3 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 2px;">565+ Acres</h3>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0;">Certified Organic Fields</p>
          </div>
          <div class="promise-card-3d tilt-3d" style="padding: var(--spacing-md); text-align: center;">
            <div class="promise-icon-3d" style="font-size: 2rem; margin-bottom: 4px;">🔬</div>
            <h3 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 2px;">9.7 / 10</h3>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0;">Average Soil Rating</p>
          </div>
          <div class="promise-card-3d tilt-3d" style="padding: var(--spacing-md); text-align: center;">
            <div class="promise-icon-3d" style="font-size: 2rem; margin-bottom: 4px;">🐛</div>
            <h3 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 2px;">17+ Years</h3>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0;">Pesticide-Free Average</p>
          </div>
        </div>

        <!-- SUB-SCREEN 1: MEET OUR GROWERS (VIRTUAL TOUR & eCommerce MODAL) -->
        <div id="farmers-sub-growers" class="farmers-sub-screen ${farmersActiveTab === 'growers' ? 'active' : ''}">
          <div class="section-header">
            <h2>Meet Our Local Farm Partners</h2>
            <p>Hover over farm cards to experience 3D tilt response. Click "Virtual Farm Tour" to browse and buy fresh produce directly from their orchards.</p>
          </div>

          <!-- Dynamic Search & Filter Controls -->
          <div class="blog-controls-container" style="margin-bottom: var(--spacing-lg);">
            <div class="blog-search-box" style="max-width: 100%;">
              <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input type="text" id="farmers-search-input" placeholder="Search growers by name, location, or crop focus..." value="${farmersSearch || ''}" aria-label="Search growers">
              ${farmersSearch ? `<button id="clear-farmers-search-btn" class="clear-search-btn">&times;</button>` : ''}
            </div>
          </div>

          <div class="farmers-grid" id="farmers-grid-area">
            <!-- Rendered via JS -->
          </div>
        </div>

        <!-- SUB-SCREEN 2: 3D MAP & AUDIT REGISTRY -->
        <div id="farmers-sub-map" class="farmers-sub-screen ${farmersActiveTab === 'map' ? 'active' : ''}">
          <div class="section-header">
            <h2>Interactive Sourcing Map & Registry</h2>
            <p>Explore geographic cooperative points. Click glowing map pins to query live soil telemetry. Search our audited organic registry below.</p>
          </div>

          <!-- Map & Live HUD Grid -->
          <div class="farmers-map-hud-layout" style="margin-bottom: var(--spacing-xxl);">
            <!-- Interactive Map Container -->
            <div class="farmers-map-container glass-panel">
              <div class="map-grid-overlay"></div>
              
              <!-- SVG Stylized Topographic Map Background -->
              <svg class="map-topo-svg" viewBox="0 0 800 500" width="100%" height="100%">
                <defs>
                  <radialGradient id="map-radial" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="var(--color-primary-light)" stop-opacity="0.3"></stop>
                    <stop offset="100%" stop-color="transparent" stop-opacity="0"></stop>
                  </radialGradient>
                </defs>
                <rect width="800" height="500" fill="url(#map-radial)"></rect>
                
                <!-- Stylized Topographic Contour Lines -->
                <path d="M 50,150 Q 200,80 400,120 T 750,90" fill="none" stroke="rgba(167, 200, 160, 0.15)" stroke-width="2"></path>
                <path d="M 100,280 Q 300,180 500,250 T 700,320" fill="none" stroke="rgba(167, 200, 160, 0.15)" stroke-width="2"></path>
                <path d="M 30,420 Q 250,320 450,400 T 780,380" fill="none" stroke="rgba(167, 200, 160, 0.15)" stroke-width="2"></path>
                
                <!-- Interactive Pins injected via JavaScript -->
                <g id="map-pins-group"></g>
              </svg>

              <!-- Map Scale Indicator -->
              <div class="map-scale-legend">
                <span>Scale: 1 inch = 12 miles</span>
                <div class="map-scale-bar"></div>
              </div>
            </div>

            <!-- Live HUD Panel -->
            <div class="farmers-hud-panel glass-panel" id="farmers-map-hud">
              <!-- Injected via JavaScript -->
            </div>
          </div>

          <!-- Certification Table Registry -->
          <div class="farm-standards" style="grid-template-columns: 1fr; margin-top: 0;">
            <div class="standard-card">
              <h3 style="color: var(--color-primary); margin-bottom: var(--spacing-sm); display: flex; align-items: center; gap: 8px;">
                <span>🛡️</span> Certified Organic & Sourcing Registry
              </h3>
              <p style="font-size: 0.88rem; color: var(--color-text-muted); margin-bottom: var(--spacing-md);">
                Verify the organic certifications, water audits, and soil health metrics for every supplier. Search fields are updated in real-time.
              </p>
              
              <div class="table-search-bar" style="margin-bottom: var(--spacing-md); display: flex; gap: var(--spacing-sm);">
                <input type="text" id="registry-search-input" class="planner-input" style="flex-grow: 1; border-radius: 50px;" placeholder="Search registry by crop type, farmer, or certification status...">
                <select id="registry-status-filter" class="planner-select" style="max-width: 200px; border-radius: 50px;">
                  <option value="all">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Audited">Audited</option>
                  <option value="Verified">Verified</option>
                </select>
              </div>

              <div style="overflow-x: auto;">
                <table class="farmers-registry-table">
                  <thead>
                    <tr>
                      <th>Producer Partner</th>
                      <th>Main Crops Sourced</th>
                      <th>Certifying Agency</th>
                      <th>Soil Health Index</th>
                      <th>Last Water Audit</th>
                      <th>Status Check</th>
                    </tr>
                  </thead>
                  <tbody id="farmers-registry-tbody">
                    <!-- Injected via JS -->
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- SUB-SCREEN 3: FARM BOOKING & SOWING CALENDAR -->
        <div id="farmers-sub-booking" class="farmers-sub-screen ${farmersActiveTab === 'booking' ? 'active' : ''}">
          <div class="section-header">
            <h2>Schedule a Farm Visit & Seasonal Calendar</h2>
            <p>Schedule a guided physical tour at our cooperative farms, or check our seasonal sowing calendar below to see crop lifecycles.</p>
          </div>

          <div class="planner-layout">
            <!-- Schedulers Booking Card -->
            <div class="planner-form-card" style="position: relative;">
              <h3 style="margin-bottom: var(--spacing-md); color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
                <span>🎫</span> Guided Tour Scheduler
              </h3>
              <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: var(--spacing-md);">
                Book a weekend tour to witness organic soil composting, bee sanctuary harvesting, and ladybug releasing programs in person.
              </p>
              
              <form id="farm-booking-form">
                <div class="planner-form-group">
                  <label class="planner-form-label" for="booking-farm">Select Cooperative Farm</label>
                  <select id="booking-farm" class="planner-select" required>
                    ${FARMERS.map(f => `<option value="${f.id}">${f.name} (${f.location})</option>`).join('')}
                  </select>
                </div>
                
                <div class="planner-form-group">
                  <label class="planner-form-label" for="booking-date">Choose Tour Date</label>
                  <input type="date" id="booking-date" class="planner-input" required min="2026-06-03">
                </div>

                <div class="planner-form-group">
                  <label class="planner-form-label" for="booking-slot">Preferred Time Slot</label>
                  <select id="booking-slot" class="planner-select" required>
                    <option value="Morning Tour (9:00 AM - 11:30 AM)">Morning Tour (9:00 AM - 11:30 AM)</option>
                    <option value="Midday Picnic Tour (12:00 PM - 2:30 PM)">Midday Picnic Tour (12:00 PM - 2:30 PM)</option>
                    <option value="Afternoon Sunset Tour (3:30 PM - 6:00 PM)">Afternoon Sunset Tour (3:30 PM - 6:00 PM)</option>
                  </select>
                </div>

                <div class="planner-form-group">
                  <label class="planner-form-label" for="booking-guests">Number of Guests</label>
                  <select id="booking-guests" class="planner-select" required>
                    <option value="1">1 Person (Solo Explorer)</option>
                    <option value="2" selected>2 People (Couple Tour)</option>
                    <option value="4">4 People (Family Package)</option>
                    <option value="6">6 People (Private Group)</option>
                  </select>
                </div>

                <div class="planner-form-group">
                  <label class="planner-form-label" for="booking-email">Confirmation Email</label>
                  <input type="email" id="booking-email" class="planner-input" required placeholder="e.g. reader@example.com">
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; border-radius: 50px;">Generate Access Ticket</button>
              </form>
            </div>

            <!-- Pass Ticket Output Area -->
            <div class="planner-output-card" style="padding: 0; min-height: 480px; justify-content: center; overflow: hidden; background: transparent; border: none;">
              <div id="booking-ticket-output" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <!-- Renders either empty state or Access Ticket Pass -->
              </div>
            </div>
          </div>

          <!-- Sowing & Harvest Timeline Widget -->
          <div class="farm-standards" style="grid-template-columns: 1fr; margin-top: var(--spacing-xxl);">
            <div class="standard-card" style="padding: var(--spacing-xl);">
              <div style="text-align: center; margin-bottom: var(--spacing-lg);">
                <h3 style="color: var(--color-primary); margin-bottom: 4px;">🌾 Organic Sowing & Harvest Calendar</h3>
                <p style="font-size: 0.88rem; color: var(--color-text-muted);">
                  Select a season below to view our local cooperative crop lifecycles from seed planting to doorstep delivery.
                </p>
              </div>

              <!-- Season Selector Buttons -->
              <div style="display: flex; gap: 8px; justify-content: center; margin-bottom: var(--spacing-xl); flex-wrap: wrap;">
                ${['spring', 'summer', 'autumn', 'winter'].map(season => `
                  <button class="blog-tag-pill ${sowingSeason === season ? 'active' : ''}" data-season-select="${season}">
                    ${season.toUpperCase()} Sowing
                  </button>
                `).join('')}
              </div>

              <!-- Sowing Timeline Graph -->
              <div class="farmers-sowing-timeline" id="sowing-timeline-area">
                <!-- Injected via JavaScript -->
              </div>
            </div>
          </div>
        </div>

        <!-- FARM SOURCING CERTIFICATIONS BOTTOM BANNER -->
        <div class="farm-standards" style="margin-top: var(--spacing-xxl);">
          <div class="standard-card">
            <h3>Sourcing & Organic Auditing</h3>
            <p>Every single farm partner undergoes rigorous biological checks to confirm pesticide-free growing, microbial compost enrichment, and local water sustainability. Certified organic criteria are monitored through quarterly transparent visits.</p>
          </div>
          <div class="standard-card">
            <h3>Carbon-Neutral Delivery Loops</h3>
            <p>Our commitment extends beyond farming. We deliver all items in 100% biodegradable bamboo crates or reusable bags. Zero plastic waste, reusable container pick-up, and carbon-neutral transit loops are core elements of our local deliveries.</p>
          </div>
        </div>
      </section>

      <!-- 6. ABOUT US PAGE -->
      <section id="about-page" class="page-section ${currentTab === 'about' ? 'active' : ''}">
        <!-- Sub-Navigation Hub (Glassmorphic) -->
        <nav class="about-subnav" aria-label="About Page Navigation">
          <button class="about-nav-btn active" data-about-tab="timeline">
            <span>📅</span> Our Journey
          </button>
          <button class="about-nav-btn" data-about-tab="pipeline">
            <span>🌱</span> Sourcing Stage
          </button>
          <button class="about-nav-btn" data-about-tab="calculator">
            <span>📊</span> Impact Calculator
          </button>
          <button class="about-nav-btn" data-about-tab="promise">
            <span>🛡️</span> The Green Promise
          </button>
        </nav>

        <!-- SCREEN 1: OUR EPIC JOURNEY (TIMELINE) -->
        <div id="about-screen-timeline" class="about-screen active">
          <div class="section-header">
            <h2>Our Epic Sourcing Story</h2>
            <p>From a small organic seed to a smart, carbon-neutral delivery ecosystem. Trace our milestones below.</p>
          </div>

          <div class="timeline-layout">
            <!-- Timeline Navigation Nodes -->
            <div class="timeline-nav-wrapper">
              <div class="timeline-line"></div>
              <div class="timeline-progress-bar" id="timeline-progress"></div>
              <div class="timeline-nodes">
                <button class="timeline-node-item active" data-year="2023" data-percent="0">
                  <div class="timeline-node-circle">2023</div>
                  <div class="timeline-node-info">
                    <span class="timeline-node-title">Root Sowing</span>
                    <span class="timeline-node-subtitle">Our humble beginning</span>
                  </div>
                </button>
                <button class="timeline-node-item" data-year="2024" data-percent="33">
                  <div class="timeline-node-circle">2024</div>
                  <div class="timeline-node-info">
                    <span class="timeline-node-title">Harvest Expanding</span>
                    <span class="timeline-node-subtitle">Supporting 20+ farms</span>
                  </div>
                </button>
                <button class="timeline-node-item" data-year="2025" data-percent="66">
                  <div class="timeline-node-circle">2025</div>
                  <div class="timeline-node-info">
                    <span class="timeline-node-title">AI Integration</span>
                    <span class="timeline-node-subtitle">Smart freshness tracking</span>
                  </div>
                </button>
                <button class="timeline-node-item" data-year="2026" data-percent="100">
                  <div class="timeline-node-circle">2026</div>
                  <div class="timeline-node-info">
                    <span class="timeline-node-title">Cinematic Delivery</span>
                    <span class="timeline-node-subtitle">Absolute transparency</span>
                  </div>
                </button>
              </div>
            </div>

            <!-- Viewport Display (Cinematic Card) -->
            <div class="cinematic-viewport glass-panel">
              <!-- 2023 Content -->
              <div class="timeline-content-pane active" id="pane-2023">
                <div class="timeline-pane-header">
                  <span class="timeline-year-badge">2023</span>
                  <span style="font-size: 2.5rem;">🌱</span>
                </div>
                <div class="timeline-card-3d tilt-3d">
                  <h3 style="color: var(--color-primary);">Root Sowing & Core Foundations</h3>
                  <p>In mid-2023, GreenBasket began with a simple idea: remove the mystery from organic shopping. We partnered with 3 local family orchards in our county to deliver fresh heirloom apples, root carrots, and hand-composted baby greens directly to community kitchens.</p>
                  <p>Without chemicals or artificial preservatives, our first year proved that local families value pure pesticide-free food, laying down the roots for our sustainable mission.</p>
                </div>
              </div>

              <!-- 2024 Content -->
              <div class="timeline-content-pane" id="pane-2024">
                <div class="timeline-pane-header">
                  <span class="timeline-year-badge">2024</span>
                  <span style="font-size: 2.5rem;">🍎</span>
                </div>
                <div class="timeline-card-3d tilt-3d">
                  <h3 style="color: var(--color-primary);">Harvest Expanding & Farm Networks</h3>
                  <p>By 2024, our network grew to over 20 certified local growers. We added seasonal berries, wildflower apiaries, and cold-pressed olive oil into our customer options, introducing the custom Weekly Organic Subscription Boxes.</p>
                  <p>Every single farm partner was thoroughly audited to confirm water conservation, compost enrichment, and organic field safety. This period solidified our reputation for 100% verified agricultural transparency.</p>
                </div>
              </div>

              <!-- 2025 Content -->
              <div class="timeline-content-pane" id="pane-2025">
                <div class="timeline-pane-header">
                  <span class="timeline-year-badge">2025</span>
                  <span style="font-size: 2.5rem;">⚡</span>
                </div>
                <div class="timeline-card-3d tilt-3d">
                  <h3 style="color: var(--color-primary);">AI Integration & Freshness Optimization</h3>
                  <p>In 2025, we integrated advanced predictive algorithms. Our platform launched automated inventory freshness alerts and smart demand forecasting models. This drastically minimized farm surplus and kept food waste below 2%.</p>
                  <p>We introduced the AI Meal Planner to translate customer health goals into tailored organic grocery carts, making smart, conscious nutrition simple and stress-free.</p>
                </div>
              </div>

              <!-- 2026 Content -->
              <div class="timeline-content-pane" id="pane-2026">
                <div class="timeline-pane-header">
                  <span class="timeline-year-badge">2026</span>
                  <span style="font-size: 2.5rem;">🛸</span>
                </div>
                <div class="timeline-card-3d tilt-3d">
                  <h3 style="color: var(--color-primary);">Cinematic Delivery & Complete Transparency</h3>
                  <p>This year, GreenBasket celebrates complete digital transparency. Customers can inspect the exact origin cards of each farmer and track dispatch routes via optimized carbon-neutral logistics assistance.</p>
                  <p>Our packaging is now 100% biodegradable and plant-sourced. The future of clean eating is here: smart, dynamic, completely honest, and exceptionally fresh.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SCREEN 2: INTERACTIVE SOURCING PIPELINE -->
        <div id="about-screen-pipeline" class="about-screen">
          <div class="section-header">
            <h2>The Pseudo-3D Sourcing Pipeline</h2>
            <p>Hover and move your mouse to tilt the stage. Click on nodes to reveal our rigorous testing and packing criteria.</p>
          </div>

          <div class="sourcing-stage-3d glass-panel tilt-3d" id="pipeline-stage">
            <div class="pipeline-track">
              <div class="pipeline-line-connector"></div>
              
              <!-- Node 1 -->
              <div class="pipeline-node active" data-step="1">
                <div class="pipeline-node-icon">🧬</div>
                <span class="pipeline-node-title">Soil Sourcing</span>
                <span class="pipeline-node-desc">Rigorous compost & pesticide audit</span>
              </div>

              <!-- Node 2 -->
              <div class="pipeline-node" data-step="2">
                <div class="pipeline-node-icon">☀️</div>
                <span class="pipeline-node-title">Sustainable Grow</span>
                <span class="pipeline-node-desc">Ladybug pest control & rain crop cycle</span>
              </div>

              <!-- Node 3 -->
              <div class="pipeline-node" data-step="3">
                <div class="pipeline-node-icon">❄️</div>
                <span class="pipeline-node-title">Cold Fresh Protection</span>
                <span class="pipeline-node-desc">Thermal audit in packing house</span>
              </div>

              <!-- Node 4 -->
              <div class="pipeline-node" data-step="4">
                <div class="pipeline-node-icon">🚚</div>
                <span class="pipeline-node-title">Carbon-Neutral Mile</span>
                <span class="pipeline-node-desc">Express delivery route routing</span>
              </div>
            </div>

            <!-- Detail Display Area -->
            <div class="pipeline-detail-card active" id="pipe-detail-1">
              <h3 style="color: var(--color-primary); margin-bottom: 8px;">🧬 Stage 1: Soil Quality & Pre-Farm Audit</h3>
              <p>Before any agricultural partner joins GreenBasket, our organic analysts run physical tests on field soil and surrounding irrigation channels. Fields must have been chemical-free for a minimum of 3 consecutive years.</p>
              <p>Our Soil Quality metrics track heavy metal absence, microbial activity, and compost levels, validating a nutrient-rich foundation for organic crop excellence.</p>
            </div>

            <div class="pipeline-detail-card" id="pipe-detail-2">
              <h3 style="color: var(--color-primary); margin-bottom: 8px;">☀️ Stage 2: Savor Sustainable Growing & Pest Control</h3>
              <p>GreenBasket farms reject chemical sprays. Instead, our growers practice biological crop protection. We introduce helpful ladybugs to naturally manage aphids, and utilize crop rotations to keep fields strong.</p>
              <p>Cover crops, natural clover pathways, and rainwater collection systems are integrated into all community partner groves, ensuring eco-conscious growth.</p>
            </div>

            <div class="pipeline-detail-card" id="pipe-detail-3">
              <h3 style="color: var(--color-primary); margin-bottom: 8px;">❄️ Stage 3: Cold-Chain Packing & Freshness Audits</h3>
              <p>Once harvested at dawn, produce immediately travels to our localized cooling nodes. Packers scan each basket to log freshness maturity and run visual checks for blemishes.</p>
              <p>Our warehouses operate at strictly audited thermal layers, protecting raw vitamin levels and crisp crunch without using synthetic waxes or preservation gases.</p>
            </div>

            <div class="pipeline-detail-card" id="pipe-detail-4">
              <h3 style="color: var(--color-primary); margin-bottom: 8px;">🚚 Stage 4: Carbon-Neutral Last Mile & Eco Packing</h3>
              <p>Your groceries are packed exclusively in biodegradable bamboo containers and organic cotton nets. Delivery dispatch relies on digital route assistance, planning carbon-neutral roads to minimize fuel emissions.</p>
              <p>If you have glass jars or cooling packs from prior baskets, hand them back to our drivers at your door to support our zero-waste container recycling cycle.</p>
            </div>
          </div>
        </div>

        <!-- SCREEN 3: ECOLOGICAL IMPACT CALCULATOR -->
        <div id="about-screen-calculator" class="about-screen">
          <div class="section-header">
            <h2>Ecological Impact Calculator</h2>
            <p>Adjust your shopping metrics to view the real environmental benefits of choosing organic daily groceries.</p>
          </div>

          <div class="calculator-layout glass-panel" style="padding: var(--spacing-lg);">
            <!-- Controls Section -->
            <div class="calculator-controls">
              <h3 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">Configure Your Households</h3>
              
              <!-- Household Size Slider -->
              <div class="slider-group">
                <div class="slider-header">
                  <span>Household Size</span>
                  <span class="slider-value" id="calc-val-size">3 People</span>
                </div>
                <input type="range" min="1" max="8" value="3" class="custom-slider" id="calc-slider-size" aria-label="Household size slider">
              </div>

              <!-- Organic grocery percentage -->
              <div class="slider-group">
                <div class="slider-header">
                  <span>Organic Groceries Ratio</span>
                  <span class="slider-value" id="calc-val-ratio">50%</span>
                </div>
                <input type="range" min="10" max="100" step="5" value="50" class="custom-slider" id="calc-slider-ratio" aria-label="Organic grocery ratio slider">
              </div>

              <!-- Diet style dropdown -->
              <div class="planner-form-group" style="margin-top: 10px;">
                <label class="planner-form-label" for="calc-diet-type" style="font-weight: 700; color: var(--color-primary);">Diet Preference</label>
                <select id="calc-diet-type" class="planner-select" aria-label="Diet preference selector">
                  <option value="vegan">Vegan Diet (100% Plant-Based)</option>
                  <option value="vegetarian" selected>Vegetarian (Dairy & Greens)</option>
                  <option value="omnivore">Organic Omnivore (Mixed Sourcing)</option>
                </select>
              </div>
            </div>

            <!-- Results Section -->
            <div class="calculator-results" style="background: rgba(255, 255, 255, 0.45); border-radius: var(--border-radius-md); border: 1px solid var(--color-border);">
              
              <!-- Circular Carbon Progress Gauge -->
              <div class="gauge-container">
                <svg class="gauge-svg" viewBox="0 0 100 100" aria-hidden="true">
                  <circle class="gauge-bg" cx="50" cy="50" r="40"></circle>
                  <circle class="gauge-progress" id="calc-progress-circle" cx="50" cy="50" r="40" stroke-dasharray="251.2" stroke-dashoffset="125.6"></circle>
                </svg>
                <div class="gauge-text-wrapper">
                  <div class="gauge-number" id="calc-result-carbon">28.5</div>
                  <div class="gauge-unit">kg CO2 Saved / year</div>
                </div>
              </div>

              <!-- Water Wave Tank (Visual Spared water) -->
              <div class="water-tank-wrapper">
                <div class="water-tank">
                  <div class="water-wave-element" id="calc-water-wave"></div>
                </div>
                <div style="text-align: center; margin-top: 8px;">
                  <div class="stat-val" id="calc-result-water" style="font-size: 1.15rem;">1,420</div>
                  <div class="stat-lbl" style="font-size: 0.65rem;">Liters Water Preserved</div>
                </div>
              </div>

              <!-- General Stats Grid -->
              <div style="display: flex; flex-direction: column; gap: var(--spacing-sm); justify-content: center;">
                <div class="stat-card">
                  <span class="stat-val" id="calc-result-pesticide">350g</span>
                  <span class="stat-lbl">Pesticides Avoided</span>
                </div>
                <div class="stat-card">
                  <span class="stat-val" id="calc-result-economy">$240</span>
                  <span class="stat-lbl">Farmer Economy Support</span>
                </div>
              </div>

              <!-- Carbon Equivalent Banner -->
              <div style="grid-column: span 2; background: var(--color-primary-light); padding: var(--spacing-sm) var(--spacing-md); border-radius: var(--border-radius-sm); font-size: 0.8rem; text-align: center; font-weight: 600; color: var(--color-primary);" id="calc-result-equivalent">
                Equivalent to planting 1.4 trees each year!
              </div>

            </div>
          </div>
        </div>

        <!-- SCREEN 4: THE GREEN PROMISE & CERTIFICATIONS -->
        <div id="about-screen-promise" class="about-screen">
          <div class="section-header">
            <h2>The Green Trust & Promises</h2>
            <p>Move your mouse over cards to experience 3D tilt perspective. Search your zone to verify organic local networks.</p>
          </div>

          <!-- 3D Parallax Tilt Card Grid -->
          <div class="promises-grid">
            <!-- Promise 1 -->
            <div class="promise-card-3d tilt-3d">
              <div class="promise-icon-3d">🛡️</div>
              <h3 style="color: var(--color-primary);">100% Certified Organic</h3>
              <p style="color: var(--color-text-muted);">Every grower in our network holds active USDA Organic certifications. No trace chemical sprays or artificial enhancers touch our soils. Clean, chemical-free nutrition is our promise.</p>
            </div>

            <!-- Promise 2 -->
            <div class="promise-card-3d tilt-3d">
              <div class="promise-icon-3d">🤝</div>
              <h3 style="color: var(--color-primary);">Fair Pay Farm Contracts</h3>
              <p style="color: var(--color-text-muted);">We establish long-term fair contracts directly with our family partner orchards. We pay above wholesale rates, protecting local farming livelihoods and supporting sustainable rural communities.</p>
            </div>

            <!-- Promise 3 -->
            <div class="promise-card-3d tilt-3d">
              <div class="promise-icon-3d">🌍</div>
              <h3 style="color: var(--color-primary);">Carbon-Neutral Mile</h3>
              <p style="color: var(--color-text-muted);">We calculate optimal routes using green delivery systems, bundle orders by neighborhood, and pack inside biodegradable crates, reducing carbon footprint by 40% compared to typical supermarket trips.</p>
            </div>
          </div>

          <!-- ZIP Code Verification Search -->
          <div class="verification-widget">
            <h3 style="color: var(--color-primary);">Verify Sourcing in Your Neighborhood</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: var(--spacing-sm);">Enter your 5-digit ZIP code to find your organic delivery status and local farm providers.</p>
            
            <div class="search-form-group">
              <input type="text" id="verify-zip-input" class="verification-input" maxlength="5" placeholder="e.g. 10001 or 90210" aria-label="Enter 5-digit ZIP code">
              <button class="btn btn-primary" id="verify-zip-btn" style="border-radius: 50px;">Verify Status</button>
            </div>

            <!-- Output Badge Showcase Area -->
            <div class="badge-showcase-area" id="verify-badge-area">
              <p style="font-size: 0.85rem; color: var(--color-text-muted); margin: 0;">Input a ZIP code and click verify to query active local certifications.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. BLOG PAGE -->
      <section id="blog-page" class="page-section ${currentTab === 'blog' ? 'active' : ''}">
        <div class="blog-hero-section scroll-reveal">
          <div class="blog-hero-overlay"></div>
          <div class="blog-hero-content">
            <span class="blog-eyebrow">GreenBasket Journal</span>
            <h2 class="blog-main-title">Healthy Living & Organic Food Blog</h2>
            <p class="blog-main-subtitle">Deep dive into organic nutrition, sustainable agriculture, and budget-friendly clean eating guides.</p>
          </div>
        </div>

        <div class="blog-controls-container">
          <div class="blog-search-box">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="blog-search" placeholder="Search the journal..." value="${blogFilters.search || ''}">
            ${blogFilters.search ? `<button id="clear-blog-search-btn" class="clear-search-btn">&times;</button>` : ''}
          </div>

          <div class="blog-tags-scroll">
            <div class="blog-tags-container">
              ${['all', 'Budget Tips', 'Subscription Guides', 'Seasonal Eating', 'Organic Science', 'Student Healthy Foods', 'Sourcing Standards'].map(tag => `
                <button class="blog-tag-pill ${blogFilters.tag === tag ? 'active' : ''}" data-blog-tag="${tag}">
                  ${tag === 'all' ? 'All Guides' : tag}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="blog-grid-3d" id="blog-grid-area">
          <!-- Rendered via JS -->
        </div>
      </section>

      <!-- 8. CONTACT & FAQ PAGE -->
      <section id="contact-page" class="page-section ${currentTab === 'contact' ? 'active' : ''}">
        <div class="section-header">
          <h2>Contact Us & FAQ</h2>
          <p>Get fast customer assistance or search answers regarding delivery zones, weekly subscriptions, and our smart meal assistant.</p>
        </div>

        <div class="contact-layout">
          <div class="contact-info-card">
            <h3>Get In Touch</h3>
            <p style="margin-bottom: var(--spacing-lg);">Have questions about organic groceries or healthy food delivery? Let us help.</p>
            
            <div class="contact-method">
              <div class="contact-method-icon">💬</div>
              <div>
                <strong>WhatsApp Support</strong>
                <p style="margin-bottom: 0;">+1 (555) 321-4321 (Mock Support)</p>
              </div>
            </div>

            <div class="contact-method">
              <div class="contact-method-icon">✉️</div>
              <div>
                <strong>Email Address</strong>
                <p style="margin-bottom: 0;">support@greenbasketorganic.com</p>
              </div>
            </div>

            <div class="contact-method">
              <div class="contact-method-icon">📍</div>
              <div>
                <strong>Delivery Zones</strong>
                <p style="margin-bottom: 0;">Metro Area & Neighboring Suburbs (Mon-Sat, 7AM - 7PM)</p>
              </div>
            </div>

            <div style="background-color: var(--color-bg-cream); padding: var(--spacing-md); border-radius: var(--border-radius-sm); border-left: 4px solid var(--color-primary); font-size: 0.85rem;">
              <strong>Return Policy:</strong> Not satisfied with freshness? Request replacement or refund within 24 hours of delivery.
            </div>
          </div>

          <div class="contact-form-card">
            <h3>Send Message</h3>
            <form id="contact-form" style="margin-top: var(--spacing-md);">
              <div class="planner-form-group">
                <label class="planner-form-label" for="contact-name">Your Name</label>
                <input type="text" id="contact-name" class="planner-input" required placeholder="e.g. John Doe">
              </div>
              <div class="planner-form-group">
                <label class="planner-form-label" for="contact-email">Email Address</label>
                <input type="email" id="contact-email" class="planner-input" required placeholder="e.g. john@example.com">
              </div>
              <div class="planner-form-group">
                <label class="planner-form-label" for="contact-topic">Topic Selector</label>
                <select id="contact-topic" class="planner-select">
                  <option value="delivery">Delivery Assistance</option>
                  <option value="subscriptions">Weekly Box Subscription</option>
                  <option value="organic-claims">Organic Certifications</option>
                  <option value="feedback">Feedback & Suggestions</option>
                </select>
              </div>
              <div class="planner-form-group">
                <label class="planner-form-label" for="contact-msg">Message</label>
                <textarea id="contact-msg" class="planner-input" required rows="4" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
            </form>
            <div id="contact-success-area"></div>
          </div>
        </div>

        <div class="faq-section">
          <h3 style="text-align: center; margin-bottom: var(--spacing-lg); color: var(--color-primary);">Frequently Asked Questions</h3>
          <div class="faq-accordion" id="faq-accordion-list">
            <!-- FAQs injected by JS -->
          </div>
        </div>

        <!-- CHATBOT WIDGET -->
        <div class="chatbot-widget" id="faq-chatbot-widget">
          <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-sm); display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 24px;">🤖</span> Smart Chatbot Assistant (FAQ Preview)
          </h4>
          <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: var(--spacing-md);">Ask quick questions about delivery, certified organic products, or returns.</p>
          
          <div class="chat-messages" id="chatbot-messages">
            <div class="chat-bubble chat-bubble-ai">Hello! How can I help you choose healthy food choices today? Click a question prompt below.</div>
          </div>

          <div style="display: flex; gap: var(--spacing-xs); flex-wrap: wrap;">
            <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-chat-q="delivery">Delivery Areas?</button>
            <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-chat-q="organic">Are products certified organic?</button>
            <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-chat-q="freshness">Freshness guarantee?</button>
            <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-chat-q="ai">AI meal planner advice?</button>
          </div>
        </div>
      </section>

      <!-- VISIBLE REALISTIC BUSINESS AI FEATURES CARD -->
      <section style="margin-top: var(--spacing-huge); border-top: 1px solid var(--color-border); padding-top: var(--spacing-xxl);">
        <div class="section-header">
          <h2>How AI Powers GreenBasket</h2>
          <p>Our smart platform integrates realistic automation workflows to protect product freshness and simplify organic shopping.</p>
        </div>
        
        <div class="ai-showcase-grid">
          <div class="ai-showcase-card scroll-reveal" data-delay="1">
            <div class="ai-showcase-icon">🛒</div>
            <h4>Smart Recommendations</h4>
            <p>Suggestions help customers find useful products faster based on diet preferences and seasonal organic fruits or vegetables.</p>
          </div>
          <div class="ai-showcase-card scroll-reveal" data-delay="2">
            <div class="ai-showcase-icon">🍽️</div>
            <h4>AI Meal Planner</h4>
            <p>Our personalized meal planner helps healthy eating feel simpler and builds personalized groceries suggestions.</p>
          </div>
          <div class="ai-showcase-card scroll-reveal" data-delay="3">
            <div class="ai-showcase-icon">💬</div>
            <h4>Chatbot FAQ</h4>
            <p>Chatbot answers delivery, product, subscription, and return questions immediately to assist shoppers.</p>
          </div>
          <div class="ai-showcase-card scroll-reveal" data-delay="4">
            <div class="ai-showcase-icon">📈</div>
            <h4>Demand Forecasting</h4>
            <p>Forecasts product demand by season and customer behaviors to help reduce food waste across our local farms network.</p>
          </div>
          <div class="ai-showcase-card scroll-reveal" data-delay="5">
            <div class="ai-showcase-icon">⏰</div>
            <h4>Freshness Alerts</h4>
            <p>Automated inventory alerts notify packers before fresh produce expires to protect organic food quality.</p>
          </div>
          <div class="ai-showcase-card scroll-reveal" data-delay="6">
            <div class="ai-showcase-icon">🚚</div>
            <h4>Route Assistance</h4>
            <p>Delivery route assistance plans optimal driving paths to improve delivery windows and reduce carbon footprint.</p>
          </div>
        </div>
      </section>

    </main>

    <!-- SHOPPING BASKET DRAWER OVERLAY -->
    <div class="basket-overlay" id="basket-drawer">
      <div class="basket-header">
        <h3>Your Shopping Basket</h3>
        <button class="basket-close-btn" aria-label="Close basket">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      
      <div class="basket-items-list" id="basket-items-list">
        <!-- Basket items -->
      </div>
      
      <div class="basket-footer">
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
          <button class="btn btn-secondary" id="clear-basket-btn" style="padding: 6px 12px; font-size: 0.8rem;">Clear Basket</button>
        </div>
        <div class="basket-total-row">
          <span>Subtotal:</span>
          <span id="basket-total-price">$0.00</span>
        </div>
        <button class="btn btn-primary" id="checkout-mock-btn" style="width: 100%;">Checkout (Mock UI)</button>
        <p style="font-size: 0.75rem; text-align: center; color: var(--color-text-muted); margin-top: var(--spacing-sm);">This is a frontend demonstration. Checkout is frontend-only.</p>
        <div id="checkout-success-msg"></div>
      </div>
    </div>

    <!-- PRODUCT DETAIL MODAL -->
    <div class="modal-backdrop" id="product-detail-modal">
      <div class="modal-content" id="product-modal-content">
        <!-- Injected via JS -->
      </div>
    </div>

    <!-- ARTICLE DETAIL MODAL -->
    <div class="modal-backdrop" id="article-detail-modal">
      <div class="modal-content" id="article-modal-content">
        <!-- Injected via JS -->
      </div>
    </div>

    <!-- FOOTER -->
    <footer>
      <div class="container footer-grid">
        <div class="footer-about">
          <h3>GreenBasket</h3>
          <p>Fresh organic food, smarter daily choices.</p>
          <p style="font-size: 0.85rem; margin-top: 10px;">GreenBasket Organic — certified products, transparent sourcing, smarter healthy shopping.</p>
        </div>
        
        <div>
          <h4>Product Categories</h4>
          <ul class="footer-nav">
            <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Fresh Produce</button></li>
            <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Organic Pantry</button></li>
            <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Dairy Alternatives</button></li>
            <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Healthy Snacks</button></li>
            <li><button class="nav-link" data-tab="subscriptions" style="padding: 0; color: #A7C8A0;">Weekly Boxes</button></li>
          </ul>
        </div>
        
        <div>
          <h4>Quick Links</h4>
          <ul class="footer-nav">
            <li><button class="nav-link" data-tab="home" style="padding: 0; color: #A7C8A0;">Home</button></li>
            <li><button class="nav-link" data-tab="planner" style="padding: 0; color: #A7C8A0;">AI Meal Planner</button></li>
            <li><button class="nav-link" data-tab="farmers" style="padding: 0; color: #A7C8A0;">Our Farmers</button></li>
            <li><button class="nav-link" data-tab="about" style="padding: 0; color: #A7C8A0;">About Us</button></li>
            <li><button class="nav-link" data-tab="contact" style="padding: 0; color: #A7C8A0;">Contact & FAQ</button></li>
          </ul>
        </div>

        <div class="footer-newsletter">
          <h4>Newsletter Sign-Up</h4>
          <p style="font-size: 0.8rem; color: #A7C8A0;">Get certified organic food tips and discounts.</p>
          <form id="newsletter-form">
            <input type="email" id="newsletter-email" required placeholder="Enter email address" aria-label="Newsletter email address">
            <button type="submit" class="btn btn-accent">Subscribe</button>
          </form>
          <div id="newsletter-success-area"></div>
        </div>
      </div>
      
      <div class="container footer-bottom">
        <p>&copy; 2026 GreenBasket Organic. All rights reserved. 
          <span class="footer-disclaimer-link" id="footer-disclaimer-link">AI Suggestions Disclaimer</span>
        </p>
        <p style="font-size: 0.75rem; color: #667267; margin-top: 5px;">Certified organic food delivery partners. Privacy & Secure payment certified.</p>
      </div>
    </footer>
  `;

  attachEventListeners();
  if (currentTab === 'home') {
    initHeroAnimation();
  } else if (currentTab === 'about') {
    initAboutPage();
  } else if (currentTab === 'farmers') {
    initFarmersHub();
    if (farmersActiveTab === 'growers') {
      renderFarmersList();
    } else if (farmersActiveTab === 'map') {
      renderFarmersMap();
      renderFarmersRegistry();
    } else if (farmersActiveTab === 'booking') {
      initFarmBookingForm();
      initFarmersSowingTimeline();
    }
  }
  initScrollRevealObserver();
}

function attachEventListeners() {
  // Navigation tabs switching
  document.querySelectorAll('[data-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      const tab = btn.getAttribute('data-tab');
      currentTab = tab;

      // Clean up scroll-driven hero listener if switching away from home
      if (window.currentHeroCleanup) {
        window.currentHeroCleanup();
        window.currentHeroCleanup = null;
      }
      
      // Update active states
      document.querySelectorAll('[data-tab]').forEach(nav => {
        if (nav.getAttribute('data-tab') === tab) {
          nav.classList.add('active');
        } else {
          nav.classList.remove('active');
        }
      });
      
      document.querySelector('.nav-mobile').classList.remove('open');
      
      document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
      });
      
      const targetSec = document.querySelector(`#${tab}-page`);
      if (targetSec) {
        targetSec.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      if (tab === 'shop') {
        renderShopProducts();
      } else if (tab === 'farmers') {
        initFarmersHub();
        if (farmersActiveTab === 'growers') {
          renderFarmersList();
        } else if (farmersActiveTab === 'map') {
          renderFarmersMap();
          renderFarmersRegistry();
        } else if (farmersActiveTab === 'booking') {
          initFarmBookingForm();
          initFarmersSowingTimeline();
        }
      } else if (tab === 'blog') {
        renderBlogList();
      } else if (tab === 'home') {
        initHeroAnimation();
      } else if (tab === 'about') {
        initAboutPage();
      }
    });
  });

  // Home Featured Category click filter
  document.querySelectorAll('[data-category-filter]').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category-filter');
      shopFilters.category = category;
      currentTab = 'shop';
      
      // Update filters sidebar state
      const radio = document.querySelector(`input[name="filter-category"][value="${category}"]`);
      if (radio) radio.checked = true;
      
      renderApp();
      renderShopProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      document.querySelector('.nav-mobile').classList.toggle('open');
    });
  }

  // Basket Overlay toggle
  const basketBtn = document.querySelector('.basket-btn');
  const basketDrawer = document.querySelector('#basket-drawer');
  const basketCloseBtn = document.querySelector('.basket-close-btn');

  if (basketBtn && basketDrawer) {
    basketBtn.addEventListener('click', () => {
      renderBasketList();
      basketDrawer.classList.add('open');
    });
  }
  if (basketCloseBtn && basketDrawer) {
    basketCloseBtn.addEventListener('click', () => {
      basketDrawer.classList.remove('open');
    });
  }

  // Shop filter inputs
  const shopSearchInput = document.querySelector('#shop-search');
  if (shopSearchInput) {
    shopSearchInput.value = shopFilters.search;
    shopSearchInput.addEventListener('input', (e) => {
      shopFilters.search = e.target.value.toLowerCase();
      renderShopProducts();
    });
  }

  document.querySelectorAll('.shop-filters-sidebar input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const groupName = e.target.name.replace('filter-', '');
      shopFilters[groupName] = e.target.value;
      renderShopProducts();
    });
  });

  // Configurator Toggles
  document.querySelectorAll('#config-tier-options button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#config-tier-options button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subscriptionConfig.tier = btn.getAttribute('data-tier');
      updateConfiguratorSummary();
    });
  });

  document.querySelectorAll('#config-size-options button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#config-size-options button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subscriptionConfig.size = btn.getAttribute('data-size');
      updateConfiguratorSummary();
    });
  });

  document.querySelectorAll('#config-freq-options button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#config-freq-options button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subscriptionConfig.frequency = btn.getAttribute('data-freq');
      updateConfiguratorSummary();
    });
  });

  document.querySelectorAll('#config-diet-options button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#config-diet-options button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subscriptionConfig.diet = btn.getAttribute('data-diet');
      updateConfiguratorSummary();
    });
  });

  const configDaySelect = document.querySelector('#config-delivery-day');
  if (configDaySelect) {
    configDaySelect.addEventListener('change', (e) => {
      subscriptionConfig.day = e.target.value;
      updateConfiguratorSummary();
    });
  }

  // Card select box CTA mapping
  document.querySelectorAll('[data-select-box]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tier = btn.getAttribute('data-select-box');
      subscriptionConfig.tier = tier;
      
      document.querySelectorAll('#config-tier-options button').forEach(b => {
        if (b.getAttribute('data-tier') === tier) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      updateConfiguratorSummary();
      document.querySelector('#box-configurator').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Build My Box Action
  const buildBoxCta = document.querySelector('#build-box-cta');
  if (buildBoxCta) {
    buildBoxCta.addEventListener('click', () => {
      const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 };
      const selectedBoxName = `${subscriptionConfig.tier.charAt(0).toUpperCase() + subscriptionConfig.tier.slice(1)} Weekly Box`;
      const price = prices[subscriptionConfig.tier] || 29.99;
      
      addToBasket({
        id: `box-${subscriptionConfig.tier}`,
        name: selectedBoxName,
        price: price,
        unit: `${subscriptionConfig.size} (${subscriptionConfig.frequency})`
      });

      const successArea = document.querySelector('#sub-success-message');
      if (successArea) {
        successArea.innerHTML = `
          <div class="success-msg">
            Success! Added ${selectedBoxName} (${subscriptionConfig.size} Size, ${subscriptionConfig.frequency}, Delivery: ${subscriptionConfig.day}) to basket.
          </div>
        `;
        setTimeout(() => { successArea.innerHTML = ''; }, 6000);
      }
    });
  }

  // AI Meal Planner Action
  const generatePlanBtn = document.querySelector('#generate-plan-btn');
  if (generatePlanBtn) {
    generatePlanBtn.addEventListener('click', () => {
      const diet = document.querySelector('#planner-diet').value;
      const budget = document.querySelector('#planner-budget').value;
      const allergies = document.querySelector('#planner-allergies').value.trim();
      const goal = document.querySelector('#planner-goal').value;
      const prefCat = document.querySelector('#planner-category').value;

      // Select real products from the catalog matching preferences
      let matched = PRODUCTS.filter(p => {
        if (p.category === 'Weekly Boxes') return false;
        if (diet === 'vegan' && p.diet !== 'vegan') return false;
        if (diet === 'vegetarian' && p.diet !== 'vegan' && p.diet !== 'vegetarian') return false;
        if (diet === 'gluten-free' && p.diet !== 'gluten-free') return false;
        if (diet === 'high-protein' && p.diet !== 'high-protein') return false;
        return true;
      });

      if (matched.length === 0) matched = PRODUCTS.slice(0, 4);
      const chosenProducts = matched.slice(0, 4);
      const totalCost = chosenProducts.reduce((sum, item) => sum + item.price, 0);

      const resultsArea = document.querySelector('#planner-results-area');
      resultsArea.innerHTML = `
        <div class="planner-result">
          <h3 style="color: var(--color-primary); margin-bottom: var(--spacing-md); border-bottom: 2px solid var(--color-sage); padding-bottom: 8px;">
            Your Personalized Weekly Suggestions
          </h3>
          
          <div class="suggestion-meal-card">
            <h4>Breakfast Choice</h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 4px;">Organic Oat porridge with sweet toppings.</p>
            <span style="font-size: 0.8rem; color: var(--color-secondary); font-weight: 600;">Suggested item: ${PRODUCTS.find(p => p.id === 12)?.name || 'Organic Rolled Oats'}</span>
          </div>

          <div class="suggestion-meal-card">
            <h4>Lunch Choice</h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 4px;">High-fiber organic green salad salad bowl.</p>
            <span style="font-size: 0.8rem; color: var(--color-secondary); font-weight: 600;">Suggested item: ${PRODUCTS.find(p => p.id === 6)?.name || 'Organic Baby Spinach'}</span>
          </div>

          <div class="suggestion-meal-card">
            <h4>Dinner Choice</h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 4px;">Penne marinara dinner bowl.</p>
            <span style="font-size: 0.8rem; color: var(--color-secondary); font-weight: 600;">Suggested item: ${PRODUCTS.find(p => p.id === 28)?.name || 'Organic Pasta Dinner Kit'}</span>
          </div>

          <div class="suggestion-meal-card">
            <h4>Snack Choice</h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 4px;">Dry organic nuts and seeds energy bowl.</p>
            <span style="font-size: 0.8rem; color: var(--color-secondary); font-weight: 600;">Suggested item: ${PRODUCTS.find(p => p.id === 22)?.name || 'Organic Mixed Nuts'}</span>
          </div>

          <div style="background-color: var(--color-primary-light); padding: var(--spacing-md); border-radius: var(--border-radius-sm); margin-top: var(--spacing-md);">
            <h4 style="color: var(--color-primary); display: flex; justify-content: space-between;">
              <span>Estimated Basket Total:</span>
              <span>$${totalCost.toFixed(2)}</span>
            </h4>
            <div class="suggestion-products-list">
              ${chosenProducts.map(p => `
                <div class="suggestion-product-row">
                  <span>${p.name} ($${p.price.toFixed(2)})</span>
                  <button class="btn btn-primary" data-add-suggest-id="${p.id}" style="padding: 4px 8px; font-size: 0.75rem;">Add</button>
                </div>
              `).join('')}
            </div>
            <button class="btn btn-primary" id="add-all-suggest-btn" style="width: 100%; margin-top: 8px;">Add All Suggestions to Basket</button>
          </div>

          <p style="font-size: 0.75rem; font-style: italic; color: var(--color-text-muted); margin-top: var(--spacing-md);">*AI suggestions are lifestyle proposals only. Consult professionals for dietary conditions or allergy management.</p>
        </div>
      `;

      // Event listener for adding suggested products
      chosenProducts.forEach(p => {
        const btn = resultsArea.querySelector(`[data-add-suggest-id="${p.id}"]`);
        if (btn) {
          btn.addEventListener('click', () => {
            addToBasket(p);
            btn.textContent = 'Added';
            btn.disabled = true;
          });
        }
      });

      const addAllBtn = resultsArea.querySelector('#add-all-suggest-btn');
      if (addAllBtn) {
        addAllBtn.addEventListener('click', () => {
          chosenProducts.forEach(p => addToBasket(p));
          addAllBtn.textContent = 'All Added ✔';
          addAllBtn.disabled = true;
        });
      }
    });
  }

  // FAQ Chatbot Actions
  document.querySelectorAll('[data-chat-q]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qType = btn.getAttribute('data-chat-q');
      const messagesArea = document.querySelector('#chatbot-messages');
      let userQ = '';
      let aiAns = '';

      if (qType === 'delivery') {
        userQ = 'What are your delivery areas?';
        aiAns = 'We deliver Monday through Saturday, from 7AM to 7PM, covering all central districts and select suburbs. Enter your zip code at checkout to verify your location.';
      } else if (qType === 'organic') {
        userQ = 'Are your products certified organic?';
        aiAns = 'Yes, all products from our partners are 100% certified organic. Sourcing and certifications are listed clearly on each card.';
      } else if (qType === 'freshness') {
        userQ = 'What is your freshness guarantee?';
        aiAns = 'Our freshness guarantee ensures that if any item is not fresh, contact support within 24 hours of delivery for a full refund or replacement.';
      } else if (qType === 'ai') {
        userQ = 'Does the AI planner provide medical advice?';
        aiAns = 'No, AI recommendations are for general lifestyle support only. Always consult a qualified professional for specific dietary or allergy needs.';
      }

      messagesArea.innerHTML += `
        <div class="chat-bubble chat-bubble-user">${userQ}</div>
        <div class="chat-bubble chat-bubble-ai">${aiAns}</div>
      `;
      messagesArea.scrollTop = messagesArea.scrollHeight;
    });
  });

  // Contact Form submit
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.querySelector('#contact-name').value;
      const topic = document.querySelector('#contact-topic').value;
      const successArea = document.querySelector('#contact-success-area');
      successArea.innerHTML = `
        <div class="success-msg">
          Thank you, ${name}! Your message regarding "${topic}" was successfully sent. Our support team will respond within 24 hours.
        </div>
      `;
      contactForm.reset();
      setTimeout(() => { successArea.innerHTML = ''; }, 6000);
    });
  }

  // Newsletter Form submit
  const newsletterForm = document.querySelector('#newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const successArea = document.querySelector('#newsletter-success-area');
      successArea.innerHTML = `
        <div class="success-msg" style="background-color: rgba(255,255,255,0.15); color: #FFF8EA; border-color: var(--color-sage); margin-top: 8px; font-size: 0.8rem;">
          Subscription confirmed! Welcome to the GreenBasket Organic newsletter.
        </div>
      `;
      newsletterForm.reset();
      setTimeout(() => { successArea.innerHTML = ''; }, 5000);
    });
  }

  // FAQ list initialization
  const faqList = document.querySelector('#faq-accordion-list');
  if (faqList) {
    faqList.innerHTML = FAQS.map((faq, index) => `
      <div class="faq-item" id="faq-item-${index}">
        <button class="faq-trigger" data-faq-index="${index}">
          ${faq.q}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="faq-content">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.faq-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const index = trigger.getAttribute('data-faq-index');
        const item = document.querySelector(`#faq-item-${index}`);
        const isOpen = item.classList.contains('open');
        
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  // Disclaimer link footer click
  const disclaimerLink = document.querySelector('#footer-disclaimer-link');
  if (disclaimerLink) {
    disclaimerLink.addEventListener('click', () => {
      currentTab = 'planner';
      renderApp();
      document.querySelector(`#planner-page`).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Clear Basket action
  const clearBasketBtn = document.querySelector('#clear-basket-btn');
  if (clearBasketBtn) {
    clearBasketBtn.addEventListener('click', () => {
      basket = [];
      updateBasketCount();
      renderBasketList();
    });
  }

  // Mock checkout action
  const checkoutBtn = document.querySelector('#checkout-mock-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (basket.length === 0) {
        alert('Your basket is empty. Add products first!');
        return;
      }
      const successArea = document.querySelector('#checkout-success-msg');
      successArea.innerHTML = `
        <div class="success-msg" style="margin-top: 8px;">
          Checkout successful! Demo only — no real payment is connected.
        </div>
      `;
      basket = [];
      updateBasketCount();
      renderBasketList();
      setTimeout(() => { successArea.innerHTML = ''; }, 6000);
    });
  }

  // Cinematic Intro Event Listeners
  const cinematicShopBtn = document.querySelector('#cinematic-shop-cta');
  if (cinematicShopBtn) {
    cinematicShopBtn.addEventListener('click', () => {
      currentTab = 'shop';

      document.querySelectorAll('[data-tab]').forEach(nav => {
        if (nav.getAttribute('data-tab') === 'shop') {
          nav.classList.add('active');
        } else {
          nav.classList.remove('active');
        }
      });

      renderApp();
      renderShopProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const cinematicScrollBtn = document.querySelector('#cinematic-scroll-btn');
  if (cinematicScrollBtn) {
    cinematicScrollBtn.addEventListener('click', () => {
      const targetSec = document.querySelector('.hero-section');
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

// --- CONFIGURATOR UTILITY ---
function updateConfiguratorSummary() {
  const summaryEl = document.querySelector('#configurator-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <strong>Custom Plan Summary:</strong> Selected <strong>${subscriptionConfig.tier.toUpperCase()} Box</strong> (${subscriptionConfig.size} Size), delivered <strong>${subscriptionConfig.frequency}</strong> on <strong>${subscriptionConfig.day}s</strong>. Preferred Diet: <strong>${subscriptionConfig.diet}</strong>.
    `;
  }
}

// --- BASKET OPERATIONS ---
function addToBasket(item) {
  const existing = basket.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    basket.push({ ...item, quantity: 1 });
  }
  updateBasketCount();
}

function removeFromBasket(id) {
  basket = basket.filter(item => item.id !== id);
  updateBasketCount();
  renderBasketList();
}

function updateBasketCount() {
  const totalQty = basket.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.basket-badge').forEach(badge => {
    badge.textContent = totalQty;
  });
}

function renderBasketList() {
  const list = document.querySelector('#basket-items-list');
  const totalPriceEl = document.querySelector('#basket-total-price');
  
  if (basket.length === 0) {
    list.innerHTML = `<p style="text-align: center; color: var(--color-text-muted); margin-top: 20px;">Your basket is empty.</p>`;
    totalPriceEl.textContent = '$0.00';
    return;
  }

  list.innerHTML = basket.map(item => `
    <div class="basket-item">
      <div style="flex-grow: 1;">
        <strong style="font-size: 0.95rem; color: var(--color-primary);">${item.name}</strong>
        <p style="font-size: 0.75rem; margin-bottom: 0;">${item.unit} &times; ${item.quantity}</p>
      </div>
      <div style="font-weight: 700; color: var(--color-accent-brown); margin-right: 12px;">
        $${(item.price * item.quantity).toFixed(2)}
      </div>
      <button class="btn-remove" data-remove-id="${item.id}">Remove</button>
    </div>
  `).join('');

  // Attach removals
  basket.forEach(item => {
    const btn = list.querySelector(`[data-remove-id="${item.id}"]`);
    if (btn) {
      btn.addEventListener('click', () => {
        removeFromBasket(item.id);
      });
    }
  });

  const total = basket.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

// --- SHOP PRODUCTS RENDER ---
function renderShopProducts() {
  const grid = document.querySelector('#shop-products-grid');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    if (shopFilters.search && !p.name.toLowerCase().includes(shopFilters.search)) return false;
    if (shopFilters.category !== 'all' && p.category !== shopFilters.category) return false;
    if (shopFilters.diet !== 'all') {
      if (shopFilters.diet === 'vegetarian' && p.diet === 'vegan') {
        // vegan fits vegetarian too
      } else if (p.diet !== shopFilters.diet) {
        return false;
      }
    }
    if (shopFilters.origin !== 'all' && p.origin !== shopFilters.origin) return false;
    if (shopFilters.price !== 'all' && p.grade !== shopFilters.price) return false;
    if (shopFilters.availability !== 'all' && p.availability !== shopFilters.availability) return false;
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding: 48px; color: var(--color-text-muted);">
        <p>No products match your selected filter criteria. Try adjusting the sidebar filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((product, idx) => `
    <div class="product-card scroll-reveal" data-delay="${(idx % 4) + 1}">
      <div class="product-image-area">
        <img class="product-img" src="${product.image}" alt="${product.name}">
        <span class="product-badge">${product.availability}</span>
      </div>
      <div class="product-card-content">
        <span class="product-card-category">${product.category} &bull; ${product.origin}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <p class="product-card-desc">${product.desc}</p>
        <div class="product-card-meta">
          <span class="product-card-price">$${product.price.toFixed(2)} <span style="font-size:0.75rem;font-weight:normal;">/ ${product.unit}</span></span>
          <div class="product-actions">
            <button class="btn btn-secondary btn-info" data-info-id="${product.id}" style="padding:6px 10px; font-size:0.8rem;">Info</button>
            <button class="btn btn-primary btn-add" data-add-id="${product.id}" style="padding:6px 10px; font-size:0.8rem;">Add</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Event handlers
  filtered.forEach(p => {
    const addBtn = grid.querySelector(`[data-add-id="${p.id}"]`);
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToBasket(p);
        const originalText = addBtn.textContent;
        addBtn.textContent = 'Added ✔';
        addBtn.style.backgroundColor = 'var(--color-secondary)';
        setTimeout(() => {
          addBtn.textContent = originalText;
          addBtn.style.backgroundColor = '';
        }, 1200);
      });
    }

    const infoBtn = grid.querySelector(`[data-info-id="${p.id}"]`);
    if (infoBtn) {
      infoBtn.addEventListener('click', () => {
        openProductModal(p.id);
      });
    }
  });
  initScrollRevealObserver();
}

// --- NEW FARMERS CINEMATIC HUB ENGINE ---
function renderFarmersList() {
  const farmersGrid = document.querySelector('#farmers-grid-area');
  if (!farmersGrid) return;

  const filtered = FARMERS.filter(f => {
    if (!farmersSearch) return true;
    const q = farmersSearch.toLowerCase();
    return f.name.toLowerCase().includes(q) || 
           f.location.toLowerCase().includes(q) || 
           f.type.toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    farmersGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--color-text-muted);">
        <p style="font-size: 1.1rem; margin-bottom: 10px;">🔍 No farm partners match your search criteria.</p>
        <button class="btn btn-secondary" id="reset-farmers-search-btn" style="border-radius: 50px;">Clear Search</button>
      </div>
    `;
    const resetSearchBtn = farmersGrid.querySelector('#reset-farmers-search-btn');
    if (resetSearchBtn) {
      resetSearchBtn.addEventListener('click', () => {
        farmersSearch = '';
        const input = document.querySelector('#farmers-search-input');
        if (input) input.value = '';
        renderFarmersList();
      });
    }
    return;
  }

  farmersGrid.innerHTML = filtered.map((farmer, idx) => `
    <div class="farmer-card-3d scroll-reveal tilt-3d" data-delay="${(idx % 2) + 1}" data-farmer-id="${farmer.id}">
      <div class="card-3d-glow"></div>
      <div class="card-3d-inner" style="padding: 0; overflow: hidden; border-radius: var(--border-radius-lg); border: 1px solid var(--color-border); background: var(--color-bg-white); transition: border-color 0.3s;">
        <div class="farmer-img-area" style="position: relative; height: 200px; overflow: hidden; background-color: var(--color-bg-cream);">
          <img class="farmer-img" src="${farmer.image}" alt="${farmer.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition-speed);">
          <span class="product-badge" style="background-color: var(--color-secondary); top: 12px; left: 12px;">${farmer.cert}</span>
        </div>
        <div class="farmer-content" style="padding: var(--spacing-lg);">
          <span class="farmer-location" style="color: var(--color-accent-brown); font-weight: 700; font-size: 0.8rem; text-transform: uppercase; display: block; margin-bottom: var(--spacing-xs);">${farmer.location}</span>
          <h3 style="font-size: 1.4rem; color: var(--color-primary); font-family: var(--font-headings); font-weight: 800; margin-bottom: 4px;">${farmer.name}</h3>
          <p style="font-weight: 700; color: var(--color-text-dark); font-size: 0.85rem; margin-bottom: 8px;">Focus: ${farmer.type}</p>
          <p style="font-size: 0.88rem; color: var(--color-text-muted); line-height: 1.5; margin-bottom: var(--spacing-lg); height: 66px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">${farmer.story}</p>
          
          <div style="display: flex; gap: 8px; border-top: 1px solid var(--color-border); padding-top: 12px; margin-top: auto;">
            <button class="btn btn-primary btn-tour" style="flex: 1; padding: 10px 14px; font-size: 0.8rem; border-radius: 50px;" data-tour-id="${farmer.id}">Virtual Farm Tour</button>
            <button class="btn btn-secondary btn-message" style="flex: 1; padding: 10px 14px; font-size: 0.8rem; border-radius: 50px;" data-message-id="${farmer.id}">Message</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Bind 3D Card Hover Tilts
  initFarmers3DTilts();

  // Bind Tour & Message buttons
  filtered.forEach(farmer => {
    const card = farmersGrid.querySelector(`[data-farmer-id="${farmer.id}"]`);
    if (card) {
      const tourBtn = card.querySelector(`.btn-tour`);
      if (tourBtn) {
        tourBtn.addEventListener('click', () => {
          openFarmerProfileModal(farmer.id);
        });
      }

      const messageBtn = card.querySelector(`.btn-message`);
      if (messageBtn) {
        messageBtn.addEventListener('click', () => {
          openFarmerProfileModal(farmer.id);
          setTimeout(() => {
            const form = document.querySelector('#direct-farmer-contact-form');
            if (form) form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 300);
        });
      }
    }
  });

  initScrollRevealObserver();
}

function initFarmers3DTilts() {
  const cards = document.querySelectorAll('.farmer-card-3d');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const dx = x - (w / 2);
      const dy = y - (h / 2);

      const rx = -(dy / (h / 2)) * 8;
      const ry = (dx / (w / 2)) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;

      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        const px = (x / w) * 100;
        const py = (y / h) * 100;
        glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0) 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        glow.style.background = '';
      }
    });
  });
}

function initFarmersHub() {
  console.log("Initializing Farmers Hub Event Listeners");

  // 1. SUB-TABS SWITCHING
  document.querySelectorAll('[data-farmers-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-farmers-tab');
      farmersActiveTab = tab;

      // Update button states
      document.querySelectorAll('[data-farmers-tab]').forEach(b => {
        if (b.getAttribute('data-farmers-tab') === tab) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });

      // Update sub-screens visibility
      document.querySelectorAll('.farmers-sub-screen').forEach(scr => {
        scr.classList.remove('active');
      });

      const targetScr = document.querySelector(`#farmers-sub-${tab}`);
      if (targetScr) {
        targetScr.classList.add('active');
      }

      // Initialize tab-specific functions
      if (tab === 'growers') {
        renderFarmersList();
      } else if (tab === 'map') {
        renderFarmersMap();
        renderFarmersRegistry();
      } else if (tab === 'booking') {
        initFarmBookingForm();
        initFarmersSowingTimeline();
      }
    });
  });

  // Growers General Search
  const searchInput = document.querySelector('#farmers-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      farmersSearch = e.target.value;
      renderFarmersList();
    });
  }

  const clearSearchBtn = document.querySelector('#clear-farmers-search-btn');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      farmersSearch = '';
      if (searchInput) searchInput.value = '';
      renderFarmersList();
    });
  }

  // Registry Search & Filters
  const regSearchInput = document.querySelector('#registry-search-input');
  if (regSearchInput) {
    regSearchInput.addEventListener('input', () => {
      renderFarmersRegistry();
    });
  }

  const regFilterSelect = document.querySelector('#registry-status-filter');
  if (regFilterSelect) {
    regFilterSelect.addEventListener('change', () => {
      renderFarmersRegistry();
    });
  }

  // Sowing season selection
  document.querySelectorAll('[data-season-select]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-season-select]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sowingSeason = btn.getAttribute('data-season-select');
      initFarmersSowingTimeline();
    });
  });
}

// 2. VIRTUAL FARM TOUR & eCommerce DIRECT SHOP MODAL
function openFarmerProfileModal(id) {
  const f = FARMERS.find(farmer => farmer.id === id);
  if (!f) return;

  selectedFarmerForModal = id;
  const modal = document.querySelector('#product-detail-modal'); // Reuse product backdrop
  const modalContent = document.querySelector('#product-modal-content');

  // Filter products belonging to this grower
  const growerProducts = PRODUCTS.filter(p => f.productIds.includes(p.id));

  modalContent.innerHTML = `
    <!-- Top Progress Bar -->
    <div class="reader-progress-container" style="z-index: 20;">
      <div class="reader-progress-bar" id="farmer-modal-progress" style="background: var(--color-primary);"></div>
    </div>

    <!-- Close Button -->
    <button class="modal-close-btn" aria-label="Close modal" id="close-farmer-modal" style="z-index: 21;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    <!-- Top Cinematic Landscape Image with overlay -->
    <div class="modal-img-area-cinematic" style="height: 280px; overflow: hidden; position: relative;">
      <img src="${f.image}" alt="${f.name}" style="width: 100%; height: 100%; object-fit: cover;">
      <div class="modal-img-overlay" style="position: absolute; bottom: 0; left: 0; right: 0; height: 120px; background: linear-gradient(to top, var(--color-bg-white), transparent);"></div>
      <span class="modal-tag-floating" style="background-color: var(--color-primary); font-weight: 700; border-radius: 20px; padding: 4px 14px; color: #fff; font-size: 0.75rem; text-transform: uppercase; position: absolute; bottom: 12px; left: 16px; z-index: 5;">${f.cert}</span>
    </div>

    <div class="modal-body-cinematic" style="padding: var(--spacing-lg) var(--spacing-xl);">
      <!-- Telemetry Info Badges HUD -->
      <div class="farmers-stats-grid" style="grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px;">
        <div style="background-color: var(--color-primary-light); padding: 8px; border-radius: 6px; text-align: center; border: 1px solid var(--color-sage);">
          <span style="display: block; font-size: 1.1rem; font-weight: 800; color: var(--color-primary);">${f.soilRating}</span>
          <span style="font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase;">Soil Rating</span>
        </div>
        <div style="background-color: var(--color-primary-light); padding: 8px; border-radius: 6px; text-align: center; border: 1px solid var(--color-sage);">
          <span style="display: block; font-size: 1.1rem; font-weight: 800; color: var(--color-primary);">${f.acres} ac</span>
          <span style="font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase;">Total Fields</span>
        </div>
        <div style="background-color: var(--color-primary-light); padding: 8px; border-radius: 6px; text-align: center; border: 1px solid var(--color-sage);">
          <span style="display: block; font-size: 1.1rem; font-weight: 800; color: var(--color-primary);">${f.distance} mi</span>
          <span style="font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase;">Transit Dist</span>
        </div>
        <div style="background-color: var(--color-primary-light); padding: 8px; border-radius: 6px; text-align: center; border: 1px solid var(--color-sage);">
          <span style="display: block; font-size: 1.1rem; font-weight: 800; color: var(--color-primary);">${f.pesticideFreeYears} yrs</span>
          <span style="font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase;">No Spray</span>
        </div>
      </div>

      <!-- General Title -->
      <h2 class="modal-title-cinematic" style="font-size: 2.2rem; color: var(--color-primary); margin-bottom: 6px; font-family: var(--font-headings); font-weight: 800;">${f.name}</h2>
      <span style="font-size: 0.85rem; font-weight: 700; color: var(--color-accent-brown); text-transform: uppercase; display: block; margin-bottom: var(--spacing-md);">Founding Partner Sourced Since ${f.foundingYear}</span>

      <div class="modal-article-text" style="margin-bottom: var(--spacing-xl);">
        <p class="cinematic-p">${f.story}</p>
        <p class="cinematic-p">During our transparent quarterly audits, the soil profile logged heavy metal absence and thriving microbial counts. Crops are watered entirely from pure rain aquifers, protecting environmental safety.</p>
      </div>

      <!-- Virtual Tour Highlights Carousel Layout -->
      <div style="margin-bottom: var(--spacing-xl); background: var(--color-bg-cream); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md);">
        <h3 style="color: var(--color-primary); font-size: 1.15rem; margin-bottom: var(--spacing-sm); font-family: var(--font-headings); font-weight: 800;">🔍 Virtual Tour & Physical Highlights</h3>
        <div class="farmers-stats-grid" style="grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
          ${f.highlights.map(h => `
            <div style="background: var(--color-bg-white); padding: 10px 14px; border-radius: var(--border-radius-sm); border-left: 3.5px solid var(--color-secondary); font-size: 0.85rem; font-weight: 600; display: flex; align-items: center; gap: 8px;">
              <span>👀</span> ${h}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- GROWER DIRECT SHOP CATALOG (eCommerce Integration) -->
      <div style="margin-bottom: var(--spacing-xl); border-top: 1px solid var(--color-border); padding-top: var(--spacing-lg);">
        <h3 style="color: var(--color-primary); font-size: 1.3rem; margin-bottom: 4px; font-family: var(--font-headings); font-weight: 800; display: flex; justify-content: space-between; align-items: center;">
          <span>🌾 Buy Direct From ${f.name.split(' ')[0]}</span>
          <span style="font-size: 0.75rem; background: var(--color-primary-light); color: var(--color-primary); padding: 4px 10px; border-radius: 20px;">Fresh In Stock</span>
        </h3>
        <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: var(--spacing-md);">Browse fresh items harvested dawn-fresh at this farm. Add them directly to your order basket below.</p>
        
        <div class="farmers-direct-catalog-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
          ${growerProducts.map(p => `
            <div class="product-card" style="flex-direction: row; padding: var(--spacing-sm); gap: 12px; align-items: center;">
              <div style="width: 80px; height: 80px; border-radius: var(--border-radius-sm); overflow: hidden; flex-shrink: 0;">
                <img src="${p.image}" alt="${p.name}" style="width: 100%; height: 100%; object-fit: cover;">
              </div>
              <div style="flex-grow: 1; min-width: 0;">
                <h4 style="font-size: 0.9rem; margin-bottom: 2px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; font-weight: 700; color: var(--color-primary);">${p.name}</h4>
                <p style="font-size: 0.85rem; font-weight: 700; color: var(--color-accent-brown); margin-bottom: 6px;">$${p.price.toFixed(2)} / <span style="font-weight: 500; color: var(--color-text-muted); font-size: 0.75rem;">${p.unit}</span></p>
                <button class="btn btn-primary btn-add-direct" data-add-direct-id="${p.id}" style="padding: 4px 10px; font-size: 0.75rem; border-radius: 50px; font-weight: 700;">Add to Cart</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Direct Messaging with Farmer -->
      <div style="border-top: 1px solid var(--color-border); padding-top: var(--spacing-lg);">
        <h3 style="color: var(--color-primary); font-size: 1.2rem; margin-bottom: var(--spacing-sm); font-family: var(--font-headings); font-weight: 800;">💬 Direct Message to Sourcing Grower</h3>
        <form class="comment-form-cinematic" id="direct-farmer-contact-form" style="margin-top: 10px;">
          <div class="comment-input-wrapper">
            <textarea id="farmer-message-text" placeholder="Ask ${f.name.split(' ')[0]} about harvesting times, soil treatment, or farm visit schedules..." required rows="2" style="border-radius: var(--border-radius-sm); font-family: inherit; font-size: 0.9rem;"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="border-radius: 50px; align-self: flex-end; padding: 8px 18px; font-size: 0.85rem;">Send Direct Message</button>
        </form>
        <div id="farmer-contact-success" style="margin-top: 10px;"></div>
      </div>

      <div style="margin-top: var(--spacing-xl); border-top: 1px solid var(--color-border); padding-top: var(--spacing-md);">
        <button class="btn btn-secondary" id="modal-farmer-close-btn" style="width: 100%; border-radius: 50px;">Close Farm Tour</button>
      </div>
    </div>
  `;

  modal.classList.add('open');

  // Modal scroll reading progress
  modalContent.addEventListener('scroll', () => {
    const bar = modalContent.querySelector('#farmer-modal-progress');
    if (bar) {
      const pct = (modalContent.scrollTop / (modalContent.scrollHeight - modalContent.clientHeight)) * 100;
      bar.style.width = `${pct}%`;
    }
  });

  // Bind close buttons
  const closeBtn = modalContent.querySelector('#close-farmer-modal');
  const closeBtnBottom = modalContent.querySelector('#modal-farmer-close-btn');
  const closeModal = () => modal.classList.remove('open');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);

  // Bind Direct Add eCommerce CTAs
  growerProducts.forEach(p => {
    const addBtn = modalContent.querySelector(`[data-add-direct-id="${p.id}"]`);
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToBasket(p);
        const originalText = addBtn.textContent;
        addBtn.textContent = 'Added ✔';
        addBtn.style.backgroundColor = 'var(--color-secondary)';
        addBtn.style.color = '#fff';
        setTimeout(() => {
          addBtn.textContent = originalText;
          addBtn.style.backgroundColor = '';
          addBtn.style.color = '';
        }, 1200);
      });
    }
  });

  // Bind Message Form Submit
  const messageForm = modalContent.querySelector('#direct-farmer-contact-form');
  const msgSuccess = modalContent.querySelector('#farmer-contact-success');
  if (messageForm) {
    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const textVal = modalContent.querySelector('#farmer-message-text').value.trim();
      if (!textVal) return;

      messageForm.reset();
      msgSuccess.innerHTML = `
        <div class="success-msg" style="padding: 10px; font-size: 0.85rem; border-radius: 6px; margin: 0; background: var(--color-primary-light); color: var(--color-primary);">
          ✨ Message successfully piped to ${f.name}! Our partners will review and send response logs back to your email within 24 hours.
        </div>
      `;
      setTimeout(() => { msgSuccess.innerHTML = ''; }, 6000);
    });
  }
}

// 3. 3D MAP VISUALIZATION HUD RENDERING
function renderFarmersMap() {
  const pinsGroup = document.querySelector('#map-pins-group');
  const hudPanel = document.querySelector('#farmers-map-hud');
  if (!pinsGroup || !hudPanel) return;

  pinsGroup.innerHTML = FARMERS.map(f => `
    <g class="map-pin-group" data-pin-id="${f.id}" style="cursor: pointer;">
      <!-- Glowing Pulse Ripple Rings -->
      <circle class="map-pin-ripple" cx="${f.x}%" cy="${f.y}%" r="15" fill="rgba(167, 200, 160, 0.45)"></circle>
      <!-- Core Pin Dot -->
      <circle class="map-pin-dot" cx="${f.x}%" cy="${f.y}%" r="7" fill="var(--color-primary)"></circle>
      <!-- Mini Label -->
      <text class="map-pin-text" x="${f.x}%" y="${f.y - 12}%" text-anchor="middle" font-size="10" font-weight="700" fill="var(--color-primary)">${f.name.split(' ')[0]}</text>
    </g>
  `).join('');

  // Setup default HUD info (Farmer 1)
  updateFarmersHUD(FARMERS[0]);

  // Bind Pin events
  document.querySelectorAll('.map-pin-group').forEach(pin => {
    const id = parseInt(pin.getAttribute('data-pin-id'));
    const f = FARMERS.find(farmer => farmer.id === id);

    pin.addEventListener('click', () => {
      // Focus pin animation
      document.querySelectorAll('.map-pin-dot').forEach(dot => dot.setAttribute('fill', 'var(--color-primary)'));
      pin.querySelector('.map-pin-dot').setAttribute('fill', 'var(--color-accent-brown)');
      updateFarmersHUD(f);
    });

    pin.addEventListener('mouseenter', () => {
      const ripple = pin.querySelector('.map-pin-ripple');
      if (ripple) {
        ripple.style.transform = 'scale(1.5)';
        ripple.style.transformOrigin = `${f.x}% ${f.y}%`;
      }
    });

    pin.addEventListener('mouseleave', () => {
      const ripple = pin.querySelector('.map-pin-ripple');
      if (ripple) ripple.style.transform = '';
    });
  });
}

function updateFarmersHUD(f) {
  const hudPanel = document.querySelector('#farmers-map-hud');
  if (!hudPanel) return;

  hudPanel.innerHTML = `
    <div class="hud-header" style="border-bottom: 1px solid var(--color-border); padding-bottom: 8px; margin-bottom: 12px;">
      <span class="hud-live-tag" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.75rem; background: var(--color-primary); color: #fff; padding: 2px 10px; border-radius: 20px; font-weight: 700;">
        <span class="live-dot" style="width: 6px; height: 6px; background: #55efc4; border-radius: 50%; display: inline-block; animation: glowingPulse 1.2s infinite alternate;"></span> LIVE TELEMETRY
      </span>
      <h3 style="color: var(--color-primary); font-size: 1.4rem; font-family: var(--font-headings); font-weight: 800; margin-top: 6px; margin-bottom: 2px;">${f.name}</h3>
      <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-accent-brown); text-transform: uppercase;">${f.location}</span>
    </div>

    <div class="hud-stats-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px;">
      <div class="hud-stat-cell" style="background: rgba(255,255,255,0.45); padding: 8px; border-radius: 6px; border: 1px solid var(--color-border);">
        <span class="hud-val" style="display:block; font-size: 1.15rem; font-weight: 800; color: var(--color-primary);">${f.soilRating} / 10</span>
        <span class="hud-lbl" style="font-size: 0.7rem; color: var(--color-text-muted); display: block; text-transform: uppercase;">Soil health index</span>
      </div>
      <div class="hud-stat-cell" style="background: rgba(255,255,255,0.45); padding: 8px; border-radius: 6px; border: 1px solid var(--color-border);">
        <span class="hud-val" style="display:block; font-size: 1.15rem; font-weight: 800; color: var(--color-primary);">${f.acres} ac</span>
        <span class="hud-lbl" style="font-size: 0.7rem; color: var(--color-text-muted); display: block; text-transform: uppercase;">Active Acres</span>
      </div>
      <div class="hud-stat-cell" style="background: rgba(255,255,255,0.45); padding: 8px; border-radius: 6px; border: 1px solid var(--color-border);">
        <span class="hud-val" style="display:block; font-size: 1.15rem; font-weight: 800; color: var(--color-primary);">${f.distance} mi</span>
        <span class="hud-lbl" style="font-size: 0.7rem; color: var(--color-text-muted); display: block; text-transform: uppercase;">Transit miles</span>
      </div>
      <div class="hud-stat-cell" style="background: rgba(255,255,255,0.45); padding: 8px; border-radius: 6px; border: 1px solid var(--color-border);">
        <span class="hud-val" style="display:block; font-size: 1.15rem; font-weight: 800; color: var(--color-primary);">${f.pesticideFreeYears} yrs</span>
        <span class="hud-lbl" style="font-size: 0.7rem; color: var(--color-text-muted); display: block; text-transform: uppercase;">Pesticide Free</span>
      </div>
    </div>

    <div style="margin-bottom: 16px;">
      <h4 style="font-size: 0.85rem; color: var(--color-primary); margin-bottom: 4px; font-weight: 700;">Agronomy Highlights:</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 4px;">
        ${f.highlights.map(h => `<span class="hud-tag" style="background: var(--color-primary-light); color: var(--color-primary); font-size: 0.75rem; padding: 2px 8px; border-radius: 4px; font-weight: 600;">${h}</span>`).join('')}
      </div>
    </div>

    <div style="display: flex; gap: 8px; margin-top: auto;">
      <button class="btn btn-primary" id="hud-tour-btn" style="flex: 1; padding: 10px 14px; font-size: 0.8rem; border-radius: 50px;">Virtual Tour</button>
      <button class="btn btn-secondary" id="hud-booking-btn" style="flex: 1; padding: 10px 14px; font-size: 0.8rem; border-radius: 50px;">Book Tour</button>
    </div>
  `;

  // Re-bind Hud events
  const tourBtn = hudPanel.querySelector('#hud-tour-btn');
  if (tourBtn) {
    tourBtn.addEventListener('click', () => {
      openFarmerProfileModal(f.id);
    });
  }

  const bookingBtn = hudPanel.querySelector('#hud-booking-btn');
  if (bookingBtn) {
    bookingBtn.addEventListener('click', () => {
      farmersActiveTab = 'booking';
      renderApp();
      const select = document.querySelector('#booking-farm');
      if (select) select.value = f.id;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 4. CERTIFIED AUDIT REGISTRY ENGINE
function renderFarmersRegistry() {
  const tbody = document.querySelector('#farmers-registry-tbody');
  if (!tbody) return;

  const qInput = document.querySelector('#registry-search-input');
  const qStatus = document.querySelector('#registry-status-filter');

  const q = qInput ? qInput.value.toLowerCase() : '';
  const statusFilter = qStatus ? qStatus.value : 'all';

  // Construct items
  const registryItems = [
    { name: 'Green Valley Farm', crops: 'Spinach, Carrots, Broccoli, Cucumbers', agency: 'USDA Organic', soilIndex: '9.8', water: 'Approved (May 2026)', status: 'Active' },
    { name: 'Sunroot Organic Fields', crops: 'Red Apples, Strawberries, Tomatoes', agency: 'USDA Organic', soilIndex: '9.6', water: 'Approved (Apr 2026)', status: 'Audited' },
    { name: 'Pure Harvest Garden', crops: 'Honey, Tomato Sauce, Mixed Seeds', agency: 'Bee-Friendly', soilIndex: '9.9', water: 'Approved (May 2026)', status: 'Verified' },
    { name: 'EcoDairy Cooperative', crops: 'Almond Milk, Oat Milk, Vegan Cheese', agency: 'Organic Network', soilIndex: '9.4', water: 'Approved (Mar 2026)', status: 'Active' }
  ];

  const filtered = registryItems.filter(item => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (q) {
      return item.name.toLowerCase().includes(q) || 
             item.crops.toLowerCase().includes(q) || 
             item.agency.toLowerCase().includes(q);
    }
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--color-text-muted); padding: var(--spacing-md);">
          No registry entries match your filter.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(item => `
    <tr class="registry-row">
      <td style="font-weight: 700; color: var(--color-primary);">${item.name}</td>
      <td>${item.crops}</td>
      <td>${item.agency}</td>
      <td style="font-weight: bold; color: var(--color-secondary);">${item.soilIndex}</td>
      <td>${item.water}</td>
      <td>
        <span style="display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;
          ${item.status === 'Active' ? 'background: rgba(85, 239, 196, 0.2); color: #00b894;' : ''}
          ${item.status === 'Audited' ? 'background: rgba(116, 185, 255, 0.2); color: #0984e3;' : ''}
          ${item.status === 'Verified' ? 'background: rgba(253, 203, 110, 0.2); color: #e17055;' : ''}
        ">
          ${item.status}
        </span>
      </td>
    </tr>
  `).join('');
}

// 5. DIRECT VISIT BOOKING & PASS GENERATION
function initFarmBookingForm() {
  const form = document.querySelector('#farm-booking-form');
  const ticketOutput = document.querySelector('#booking-ticket-output');
  if (!form || !ticketOutput) return;

  // Render initial empty state or current ticket
  if (farmersBookingPass) {
    renderAccessTicket();
  } else {
    ticketOutput.innerHTML = `
      <div class="planner-output-empty" style="animation: fadeIn 0.4s ease-out;">
        <span style="font-size: 48px;">🎫</span>
        <p style="margin-top: 10px; color: var(--color-text-muted);">Configure booking preferences and submit details to generate a printable tour access ticket pass.</p>
      </div>
    `;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const farmId = parseInt(document.querySelector('#booking-farm').value);
    const date = document.querySelector('#booking-date').value;
    const slot = document.querySelector('#booking-slot').value;
    const guests = parseInt(document.querySelector('#booking-guests').value);
    const email = document.querySelector('#booking-email').value;

    const f = FARMERS.find(farmer => farmer.id === farmId);

    // Set global ticket state
    farmersBookingPass = {
      farmName: f.name,
      location: f.location,
      date: date,
      timeSlot: slot,
      guestsCount: guests,
      email: email,
      ticketCode: 'GBF-' + Math.floor(100000 + Math.random() * 900000)
    };

    renderAccessTicket();
  });
}

function renderAccessTicket() {
  const ticketOutput = document.querySelector('#booking-ticket-output');
  if (!ticketOutput || !farmersBookingPass) return;

  const ticket = farmersBookingPass;

  ticketOutput.innerHTML = `
    <div class="farmers-access-pass" style="animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; width: 100%; max-width: 380px;">
      <!-- Pass Header -->
      <div class="pass-header" style="background: var(--color-primary); color: #fff; padding: var(--spacing-md); border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0; text-align: center; position: relative;">
        <div style="font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.8;">GreenBasket Farm Access</div>
        <h4 style="margin: 4px 0 0 0; font-size: 1.3rem; font-family: var(--font-headings); font-weight: 800; color: #fff;">Guided Tour Pass</h4>
        <span style="font-size: 2.2rem; position: absolute; top: 12px; right: 16px; opacity: 0.15;">🚜</span>
      </div>

      <!-- Pass Body -->
      <div class="pass-body" style="background: var(--color-bg-white); border-left: 1px dashed var(--color-border); border-right: 1px dashed var(--color-border); padding: var(--spacing-lg); color: var(--color-text-dark); position: relative;">
        <div style="margin-bottom: 12px;">
          <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Cooperative Partner</label>
          <div style="font-weight: 800; font-size: 1.1rem; color: var(--color-primary);">${ticket.farmName}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">${ticket.location}</div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
          <div>
            <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Scheduled Date</label>
            <div style="font-weight: 700; font-size: 0.9rem;">${ticket.date}</div>
          </div>
          <div>
            <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Visitor Count</label>
            <div style="font-weight: 700; font-size: 0.9rem;">${ticket.guestsCount} ${ticket.guestsCount === 1 ? 'Guest' : 'Guests'}</div>
          </div>
        </div>

        <div style="margin-bottom: var(--spacing-md);">
          <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Tour Session</label>
          <div style="font-weight: 700; font-size: 0.85rem;">${ticket.timeSlot}</div>
        </div>

        <div style="margin-bottom: 4px;">
          <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Registered Email</label>
          <div style="font-size: 0.8rem; font-weight: 600; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${ticket.email}</div>
        </div>

        <!-- Flaps left/right cutout overlay via CSS classes in style.css -->
        <div class="pass-cutout-left" style="width: 16px; height: 16px; background: var(--color-bg-white); border-radius: 50%; position: absolute; bottom: -8px; left: -8px; border: 1px solid var(--color-border);"></div>
        <div class="pass-cutout-right" style="width: 16px; height: 16px; background: var(--color-bg-white); border-radius: 50%; position: absolute; bottom: -8px; right: -8px; border: 1px solid var(--color-border);"></div>
      </div>

      <!-- Pass Footer Barcode -->
      <div class="pass-footer" style="background: var(--color-bg-cream); border: 1px solid var(--color-border); border-top: 1px dashed var(--color-border); border-radius: 0 0 var(--border-radius-lg) var(--border-radius-lg); padding: var(--spacing-md); text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <span style="font-size: 0.7rem; font-weight: 700; color: var(--color-text-muted); margin-bottom: 6px; letter-spacing: 0.05em;">TICKET ID: ${ticket.ticketCode}</span>
        
        <!-- Mock Barcode System representation (CSS lines) -->
        <div class="mock-barcode" style="width: 220px; height: 42px; background: repeating-linear-gradient(90deg, #1C2520, #1C2520 2px, transparent 2px, transparent 6px, #1C2520 6px, #1C2520 8px, transparent 8px, transparent 12px); opacity: 0.85;"></div>
        
        <p style="font-size: 0.65rem; color: var(--color-text-muted); margin: 6px 0 0 0;">Show this pass on mobile at the farm entrance loop gate.</p>
        <button class="btn btn-secondary" id="reset-booking-btn" style="padding: 4px 10px; font-size: 0.75rem; border-radius: 50px; margin-top: 10px;">Cancel Booking</button>
      </div>
    </div>
  `;

  // Bind reset button
  const resetBtn = ticketOutput.querySelector('#reset-booking-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      farmersBookingPass = null;
      initFarmBookingForm();
    });
  }
}

// 6. SEASONAL CROP CALENDAR GRAPH
function initFarmersSowingTimeline() {
  const container = document.querySelector('#sowing-timeline-area');
  if (!container) return;

  const database = {
    spring: [
      { crop: 'Baby Spinach', stage: 'Sowing Seed', progress: 25, duration: '20 days to sprout', farmer: 'Green Valley Farm', icon: '🌱' },
      { crop: 'Organic Radishes', stage: 'Growing Vegetative', progress: 60, duration: '15 days to mature', farmer: 'Green Valley Farm', icon: '🌿' },
      { crop: 'Heirloom Strawberries', stage: 'Dawn Harvest', progress: 100, duration: 'Ready for shipping!', farmer: 'Sunroot Organic Fields', icon: '🍓' }
    ],
    summer: [
      { crop: 'Autumn Broccoli', stage: 'Sowing Seed', progress: 20, duration: '25 days to sprout', farmer: 'Green Valley Farm', icon: '🥦' },
      { crop: 'Heirloom Tomatoes', stage: 'Vines Ripening', progress: 75, duration: '10 days to perfect pick', farmer: 'Sunroot Fields', icon: '🍅' },
      { crop: 'Wildflower Honey', stage: 'Nectar Harvest', progress: 100, duration: 'Pressing honeycomb logs!', farmer: 'Pure Harvest Garden', icon: '🍯' }
    ],
    autumn: [
      { crop: 'Winter Wheat/Oats', stage: 'Sowing Seed', progress: 30, duration: 'Winter root dormant', farmer: 'EcoDairy Cooperative', icon: '🌾' },
      { crop: 'Orange Carrots', stage: 'Vegetative Growing', progress: 65, duration: '20 days to sweet harvest', farmer: 'Green Valley Farm', icon: '🥕' },
      { crop: 'Organic Red Apples', stage: 'Orchard Harvest', progress: 100, duration: 'Baskets shipping!', farmer: 'Sunroot Fields', icon: '🍎' }
    ],
    winter: [
      { crop: 'Windowsill Basil/Mint', stage: 'Greenhouse Sowing', progress: 40, duration: 'Sprouting in greenhouse', farmer: 'Pure Harvest Garden', icon: '🌱' },
      { crop: 'Green Cabbage', stage: 'Cold Growing', progress: 55, duration: 'Slow growth cycles', farmer: 'Green Valley Farm', icon: '🥬' },
      { crop: 'Root Parsnips', stage: 'Deep Frost Harvest', progress: 100, duration: 'Sweetened by frost!', farmer: 'Green Valley Farm', icon: '🥔' }
    ]
  };

  const cropsList = database[sowingSeason] || database.spring;

  container.innerHTML = cropsList.map(item => `
    <div class="timeline-row scroll-reveal" style="background: var(--color-bg-white); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); display: flex; flex-direction: column; gap: 8px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <h4 style="color: var(--color-primary); font-size: 1rem; margin: 0; display: flex; align-items: center; gap: 6px;">
          <span style="font-size: 1.25rem;">${item.icon}</span> ${item.crop}
        </h4>
        <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-accent-brown); background: var(--color-bg-cream); padding: 2px 8px; border-radius: 4px;">Sourced by ${item.farmer.split(' ')[0]}</span>
      </div>

      <!-- Linear Timeline Progress Bar -->
      <div style="margin: 4px 0;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; margin-bottom: 2px;">
          <span style="color: var(--color-text-muted);">${item.stage}</span>
          <span style="color: var(--color-primary);">${item.progress}%</span>
        </div>
        <div class="reader-progress-container" style="height: 8px; background: var(--color-bg-cream); border-radius: 4px; overflow: hidden; border: 1px solid var(--color-border); position: relative;">
          <div style="width: ${item.progress}%; background: var(--color-secondary); height: 100%; border-radius: 4px; transition: width 0.8s ease;"></div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">
        <span>Stage: Sowing ➔ Growth ➔ Yield</span>
        <span>🕒 Status: ${item.duration}</span>
      </div>
    </div>
  `).join('');

  initScrollRevealObserver();
}


// --- RENDER BLOG ARTICLES ---
function renderBlogList() {
  // Bind outer search input once
  const searchInput = document.querySelector('#blog-search');
  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = "true";
    searchInput.addEventListener('input', (e) => {
      blogFilters.search = e.target.value.toLowerCase();
      renderBlogGridOnly();
    });
  }

  // Tag pills binding
  document.querySelectorAll('.blog-tag-pill').forEach(pill => {
    if (!pill.dataset.bound) {
      pill.dataset.bound = "true";
      pill.addEventListener('click', () => {
        document.querySelectorAll('.blog-tag-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        blogFilters.tag = pill.getAttribute('data-blog-tag');
        renderBlogGridOnly();
      });
    }
  });

  renderBlogGridOnly();
}

function renderBlogGridOnly() {
  const grid = document.querySelector('#blog-grid-area');
  if (!grid) return;

  const filtered = ARTICLES.filter(a => {
    if (blogFilters.tag !== 'all' && a.tag !== blogFilters.tag) return false;
    if (blogFilters.search) {
      const q = blogFilters.search.toLowerCase();
      const matchTitle = a.title.toLowerCase().includes(q);
      const matchSummary = a.summary.toLowerCase().includes(q);
      const matchTag = a.tag.toLowerCase().includes(q);
      if (!matchTitle && !matchSummary && matchTag) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="blog-empty-state scroll-reveal">
        <div class="empty-icon">🔍</div>
        <h3>No Articles Found</h3>
        <p>We couldn't find any journal entries matching your criteria. Try adjusting your search term.</p>
        <button class="btn btn-secondary reset-filters-btn" style="border-radius:50px; margin-top:10px;">Reset Filters</button>
      </div>
    `;

    const resetBtn = grid.querySelector('.reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const searchInput = document.querySelector('#blog-search');
        if (searchInput) searchInput.value = '';
        blogFilters.search = '';
        blogFilters.tag = 'all';

        document.querySelectorAll('.blog-tag-pill').forEach(p => {
          if (p.getAttribute('data-blog-tag') === 'all') p.classList.add('active');
          else p.classList.remove('active');
        });

        renderBlogGridOnly();
      });
    }
    return;
  }

  grid.innerHTML = filtered.map((article, idx) => `
    <article class="blog-card-3d scroll-reveal" data-delay="${(idx % 3) + 1}" data-article-id="${article.id}">
      <div class="card-3d-glow"></div>
      <div class="card-3d-inner">
        <div class="blog-card-header">
          <div class="blog-author-badge">
            <img class="blog-author-avatar" src="${article.author.avatar}" alt="${article.author.name}">
            <div class="blog-author-info">
              <span class="blog-author-name">${article.author.name}</span>
              <span class="blog-author-role">${article.author.role}</span>
            </div>
          </div>
          <span class="blog-card-date">${article.date}</span>
        </div>

        <div class="blog-card-image-wrapper">
          <img class="blog-card-image" src="${article.image}" alt="${article.title}">
          <span class="blog-card-tag">${article.tag}</span>
        </div>

        <div class="blog-card-body">
          <h3 class="blog-card-title">${article.title}</h3>
          <p class="blog-card-summary">${article.summary}</p>
        </div>

        <div class="blog-card-footer">
          <span class="blog-card-readtime">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="meta-icon" style="width:14px;height:14px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            ${article.time}
          </span>

          <div class="blog-card-actions">
            <span class="blog-action-item">
              <svg viewBox="0 0 24 24" fill="currentColor" class="meta-icon clap-icon" style="width:14px;height:14px;color:var(--color-secondary);"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              <span class="action-count">${article.claps}</span>
            </span>
            <span class="blog-action-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="meta-icon" style="width:14px;height:14px;color:var(--color-primary);"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <span class="action-count">${article.comments.length}</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  // Attach click listeners to cards
  filtered.forEach(a => {
    const card = grid.querySelector(`[data-article-id="${a.id}"]`);
    if (card) {
      card.addEventListener('click', () => {
        openArticleModal(a.id);
      });
    }
  });

  init3DTilt();
  initScrollRevealObserver();
}

function init3DTilt() {
  const cards = document.querySelectorAll('.blog-card-3d');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const w = rect.width;
      const h = rect.height;

      const dx = x - (w / 2);
      const dy = y - (h / 2);

      const rx = -(dy / (h / 2)) * 6;
      const ry = (dx / (w / 2)) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;

      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        const px = (x / w) * 100;
        const py = (y / h) * 100;
        glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        glow.style.background = '';
      }
    });
  });
}

// --- DETAILS MODALS ---
function openProductModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;
  
  const modal = document.querySelector('#product-detail-modal');
  const modalContent = document.querySelector('#product-modal-content');
  
  modalContent.innerHTML = `
    <button class="modal-close-btn" aria-label="Close modal" id="close-prod-modal">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="modal-img-area">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <span style="font-size:0.75rem; text-transform:uppercase; font-weight:700; color:var(--color-secondary);">${p.category}</span>
    <h2 style="font-size:2rem; margin-top:4px; margin-bottom:8px;">${p.name}</h2>
    <h3 style="color:var(--color-accent-brown); font-size:1.5rem; margin-bottom:12px;">$${p.price.toFixed(2)} <span style="font-size:0.9rem; font-weight:normal; color:var(--color-text-muted);">/ ${p.unit}</span></h3>
    <p>${p.desc}</p>
    <div style="background-color:var(--color-bg-cream); padding:12px; border-radius:6px; margin:16px 0; border-left:4px solid var(--color-primary); font-size:0.9rem;">
      <p style="margin-bottom:4px;"><strong>Origin:</strong> ${p.origin}</p>
      <p style="margin-bottom:4px;"><strong>Diet Tags:</strong> ${p.diet}</p>
      <p style="margin-bottom:0;"><strong>Availability Status:</strong> ${p.availability}</p>
    </div>
    <div style="display:flex; gap:12px;">
      <button class="btn btn-primary" id="modal-add-to-basket-btn" style="flex-grow:1;">Add To Basket</button>
      <button class="btn btn-secondary" id="modal-close-btn-bottom">Close Details</button>
    </div>
  `;

  modal.classList.add('open');

  const closeBtn = modalContent.querySelector('#close-prod-modal');
  const closeBtnBottom = modalContent.querySelector('#modal-close-btn-bottom');
  const addBtn = modalContent.querySelector('#modal-add-to-basket-btn');

  const closeModal = () => modal.classList.remove('open');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToBasket(p);
      addBtn.textContent = 'Added ✔';
      addBtn.style.backgroundColor = 'var(--color-secondary)';
      setTimeout(() => {
        closeModal();
      }, 1000);
    });
  }
}

function openArticleModal(id) {
  const a = ARTICLES.find(art => art.id === id);
  if (!a) return;
  
  const modal = document.querySelector('#article-detail-modal');
  const modalContent = document.querySelector('#article-modal-content');

  // Local helper for related posts
  const getRelatedArticlesHTML = (currId) => {
    const current = ARTICLES.find(art => art.id === currId);
    let matches = ARTICLES.filter(art => art.id !== currId && art.tag === current.tag);
    if (matches.length === 0) {
      matches = ARTICLES.filter(art => art.id !== currId);
    }
    const related = matches.slice(0, 2);

    return related.map(art => `
      <div class="related-card-cinematic" data-related-id="${art.id}">
        <img src="${art.image}" alt="${art.title}">
        <div class="related-info">
          <span class="related-tag">${art.tag}</span>
          <h4>${art.title}</h4>
        </div>
      </div>
    `).join('');
  };
  
  modalContent.innerHTML = `
    <!-- Top Progress Bar -->
    <div class="reader-progress-container">
      <div class="reader-progress-bar" id="art-progress-bar"></div>
    </div>

    <!-- Close button -->
    <button class="modal-close-btn" aria-label="Close modal" id="close-art-modal" style="z-index: 10;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    <!-- Top Landscape Image with overlay -->
    <div class="modal-img-area-cinematic">
      <img src="${a.image}" alt="${a.title}">
      <div class="modal-img-overlay"></div>
      <span class="modal-tag-floating">${a.tag}</span>
    </div>

    <div class="modal-body-cinematic">
      <!-- Meta details -->
      <div class="modal-meta-row">
        <span class="modal-meta-item">📅 ${a.date}</span>
        <span class="modal-meta-item">⏱️ ${a.time}</span>
      </div>

      <!-- Main Title -->
      <h2 class="modal-title-cinematic">${a.title}</h2>

      <!-- Author Card -->
      <div class="modal-author-card">
        <img class="author-avatar" src="${a.author.avatar}" alt="${a.author.name}">
        <div class="author-info">
          <h4>Written by <strong>${a.author.name}</strong></h4>
          <p>${a.author.role}</p>
        </div>
      </div>

      <!-- Article content paragraphs -->
      <div class="modal-article-text">
        ${a.paragraphs.map(p => `<p class="cinematic-p">${p}</p>`).join('')}
      </div>

      <!-- Reaction Actions Row -->
      <div class="modal-actions-row">
        <button class="action-btn-cinematic clap-btn" id="modal-clap-btn">
          <span class="clap-emoji">👏</span>
          <span id="modal-claps-count">${a.claps}</span> claps
          <div class="clap-particles-holder" id="clap-particles"></div>
        </button>

        <button class="action-btn-cinematic share-btn" id="modal-share-btn">
          <span class="share-emoji">🔗</span> Copy Link
        </button>
      </div>
      <div id="modal-share-toast" class="modal-toast-success"></div>

      <!-- Related articles section -->
      <div class="modal-related-section">
        <h3>Keep Reading</h3>
        <div class="related-articles-grid">
          ${getRelatedArticlesHTML(a.id)}
        </div>
      </div>

      <!-- Interactive Comments section -->
      <div class="modal-comments-section">
        <h3>Discussion (<span id="modal-comments-title-count">${a.comments.length}</span>)</h3>
        
        <div class="comments-list-wrapper" id="modal-comments-list">
          ${a.comments.length === 0 ? 
            `<p class="no-comments-msg">No comments yet. Be the first to start the conversation!</p>` : 
            a.comments.map(c => `
              <div class="comment-item-cinematic animate-comment">
                <img class="comment-avatar" src="${c.avatar}" alt="${c.name}">
                <div class="comment-content">
                  <div class="comment-header">
                    <span class="comment-username">${c.name}</span>
                    <span class="comment-time">${c.time}</span>
                  </div>
                  <p class="comment-text">${c.text}</p>
                </div>
              </div>
            `).join('')
          }
        </div>

        <form class="comment-form-cinematic" id="modal-comment-form">
          <div class="comment-input-wrapper">
            <img class="comment-avatar" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="Your Avatar">
            <textarea id="comment-text-input" placeholder="Join the discussion... write your thoughts..." required rows="2"></textarea>
          </div>
          <button type="submit" class="btn btn-primary submit-comment-btn" style="border-radius: 50px; align-self: flex-end;">Post Comment</button>
        </form>
      </div>

      <div class="modal-bottom-navigation" style="margin-top: 30px;">
        <button class="btn btn-secondary" id="modal-art-close-btn" style="width: 100%; border-radius:50px;">Close Article</button>
      </div>
    </div>
  `;

  modal.classList.add('open');

  // Track progress bar on scroll inside the modal content box
  modalContent.addEventListener('scroll', () => {
    const bar = modalContent.querySelector('#art-progress-bar');
    if (bar) {
      const pct = (modalContent.scrollTop / (modalContent.scrollHeight - modalContent.clientHeight)) * 100;
      bar.style.width = `${pct}%`;
    }
  });

  const closeBtn = modalContent.querySelector('#close-art-modal');
  const closeBtnBottom = modalContent.querySelector('#modal-art-close-btn');

  const closeModal = () => modal.classList.remove('open');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);

  // Clap reaction implementation with particle burst
  const clapBtn = modalContent.querySelector('#modal-clap-btn');
  if (clapBtn) {
    clapBtn.addEventListener('click', () => {
      a.claps++;
      const clapsCount = modalContent.querySelector('#modal-claps-count');
      if (clapsCount) clapsCount.textContent = a.claps;

      // Particle animator
      const container = clapBtn.querySelector('#clap-particles');
      if (container) {
        for (let i = 0; i < 6; i++) {
          const particle = document.createElement('span');
          particle.className = 'clap-particle';
          particle.innerHTML = '👏';
          particle.style.left = `${Math.random() * 80 + 10}%`;
          particle.style.top = `60%`;
          particle.style.transform = `scale(${Math.random() * 0.6 + 0.4})`;
          particle.style.animation = `floatUpAndFade 0.8s ease-out forwards`;
          
          container.appendChild(particle);
          setTimeout(() => particle.remove(), 800);
        }
      }

      // Sync claps count back to the main cards grid
      renderBlogGridOnly();
    });
  }

  // Clipboard share implementation with custom slide toast notifications
  const shareBtn = modalContent.querySelector('#modal-share-btn');
  const shareToast = modalContent.querySelector('#modal-share-toast');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const shareUrl = window.location.origin + '?tab=blog&article=' + a.id;
      navigator.clipboard.writeText(shareUrl).then(() => {
        if (shareToast) {
          shareToast.textContent = '✔ Copied article link to clipboard!';
          shareToast.classList.add('visible');
          setTimeout(() => shareToast.classList.remove('visible'), 3000);
        }
      }).catch(() => {
        if (shareToast) {
          shareToast.textContent = '✔ Ready to copy: ' + shareUrl;
          shareToast.classList.add('visible');
        }
      });
    });
  }

  // Related post switching triggers
  modalContent.querySelectorAll('.related-card-cinematic').forEach(card => {
    card.addEventListener('click', () => {
      const relId = parseInt(card.getAttribute('data-related-id'));
      openArticleModal(relId);
      modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Dynamic comments engine submit trigger
  const commentForm = modalContent.querySelector('#modal-comment-form');
  if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = modalContent.querySelector('#comment-text-input');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;

      // Push into ARTICLES array
      a.comments.push({
        name: 'You (Guest Reader)',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
        text: text,
        time: 'Just now'
      });

      input.value = '';

      // Redraw list dynamically
      const commentsList = modalContent.querySelector('#modal-comments-list');
      const commentsTitleCount = modalContent.querySelector('#modal-comments-title-count');
      
      if (commentsTitleCount) commentsTitleCount.textContent = a.comments.length;
      
      if (commentsList) {
        // Clear empty message if any
        commentsList.innerHTML = a.comments.map(c => `
          <div class="comment-item-cinematic animate-comment">
            <img class="comment-avatar" src="${c.avatar}" alt="${c.name}">
            <div class="comment-content">
              <div class="comment-header">
                <span class="comment-username">${c.name}</span>
                <span class="comment-time">${c.time}</span>
              </div>
              <p class="comment-text">${c.text}</p>
            </div>
          </div>
        `).join('');
      }

      // Sync back to main blog cards
      renderBlogGridOnly();
    });
  }
}

function initHeroAnimation() {
  const container = document.querySelector('.scroll-expand-container');
  if (!container) return;

  const sticky = container.querySelector('.scroll-expand-sticky');
  const bg = container.querySelector('.scroll-expand-bg');
  const titleLeft = container.querySelector('.scroll-expand-title-left');
  const titleRight = container.querySelector('.scroll-expand-title-right');
  const card = container.querySelector('.scroll-expand-card');
  const mediaOverlay = container.querySelector('.scroll-expand-media-overlay');
  const content = container.querySelector('.scroll-expand-content');

  let ticking = false;

  function updateHero() {
    if (currentTab !== 'home') return;
    const rect = container.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalScrollDist = container.offsetHeight - viewportHeight;

    let progress = 0;
    if (rect.top <= 0) {
      progress = Math.min(Math.max(-rect.top / totalScrollDist, 0), 1);
    }

    const isMobile = window.innerWidth <= 480;
    const startW = isMobile ? 240 : 300;
    const startH = isMobile ? 320 : 400;
    const endW = window.innerWidth;
    const endH = viewportHeight;

    const currentW = startW + (endW - startW) * progress;
    const currentH = startH + (endH - startH) * progress;
    const borderRadius = 24 * (1 - progress);

    if (card) {
      card.style.width = `${currentW}px`;
      card.style.height = `${currentH}px`;
      card.style.borderRadius = `${borderRadius}px`;
    }

    if (bg) {
      bg.style.opacity = 1 - progress;
    }

    const titleTranslateX = progress * 150;
    const titleOpacity = 1 - progress * 1.5;
    if (titleLeft) {
      titleLeft.style.transform = `translateX(-${titleTranslateX}%)`;
      titleLeft.style.opacity = titleOpacity;
    }
    if (titleRight) {
      titleRight.style.transform = `translateX(${titleTranslateX}%)`;
      titleRight.style.opacity = titleOpacity;
    }

    if (mediaOverlay) {
      mediaOverlay.style.opacity = 0.5 * (1 - progress);
    }

    if (content) {
      if (progress > 0.65) {
        const contentProgress = (progress - 0.65) / 0.35;
        content.style.opacity = contentProgress;
        content.style.pointerEvents = 'auto';
        content.style.transform = `translateY(${(1 - contentProgress) * 20}px)`;
      } else {
        content.style.opacity = 0;
        content.style.pointerEvents = 'none';
        content.style.transform = 'translateY(20px)';
      }
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateHero);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  
  updateHero();

  window.currentHeroCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

// --- DYNAMIC ABOUT US PAGE INITIALIZER (CINEMATIC 3D) ---
function initAboutPage() {
  console.log("Initializing Cinematic 3D About Page Actions");

  // 1. SCREEN TABS SWITCHING
  const subnavButtons = document.querySelectorAll('.about-nav-btn');
  const screens = document.querySelectorAll('.about-screen');

  subnavButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetScreenId = btn.getAttribute('data-about-tab');
      
      // Update active states of sub-nav buttons
      subnavButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Hide all screens and show target screen
      screens.forEach(screen => {
        screen.classList.remove('active');
      });
      
      const targetScreen = document.getElementById(`about-screen-${targetScreenId}`);
      if (targetScreen) {
        targetScreen.classList.add('active');
        targetScreen.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // 2. TIMELINE SCREEN INTERACTION (SCREEN 1)
  const timelineNodes = document.querySelectorAll('.timeline-node-item');
  const progressLine = document.getElementById('timeline-progress');
  const panes = document.querySelectorAll('.timeline-content-pane');

  timelineNodes.forEach(node => {
    node.addEventListener('click', () => {
      // Deactivate all nodes and activate clicked one
      timelineNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      
      const year = node.getAttribute('data-year');
      const percent = node.getAttribute('data-percent');
      
      // Update vertical progress line height
      if (progressLine) {
        progressLine.style.height = `${percent}%`;
      }
      
      // Pivot content panes
      panes.forEach(pane => {
        pane.classList.remove('active');
      });
      
      const targetPane = document.getElementById(`pane-${year}`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // 3. SOURCING PIPELINE INTERACTION (SCREEN 2)
  const pipelineNodes = document.querySelectorAll('.pipeline-node');
  const pipelineDetails = document.querySelectorAll('.pipeline-detail-card');

  pipelineNodes.forEach(node => {
    node.addEventListener('click', () => {
      pipelineNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      
      const step = node.getAttribute('data-step');
      
      pipelineDetails.forEach(detail => {
        detail.classList.remove('active');
      });
      
      const targetDetail = document.getElementById(`pipe-detail-${step}`);
      if (targetDetail) {
        targetDetail.classList.add('active');
      }
    });
  });

  // 4. ECOLOGICAL CALCULATOR LOGIC (SCREEN 3)
  const sizeSlider = document.getElementById('calc-slider-size');
  const ratioSlider = document.getElementById('calc-slider-ratio');
  const dietSelect = document.getElementById('calc-diet-type');

  const valSizeLabel = document.getElementById('calc-val-size');
  const valRatioLabel = document.getElementById('calc-val-ratio');

  const carbonResult = document.getElementById('calc-result-carbon');
  const progressCircle = document.getElementById('calc-progress-circle');
  const waterResult = document.getElementById('calc-result-water');
  const waterWave = document.getElementById('calc-water-wave');
  const pesticideResult = document.getElementById('calc-result-pesticide');
  const economyResult = document.getElementById('calc-result-economy');
  const equivalentText = document.getElementById('calc-result-equivalent');

  function runCounterAnimation(element, start, end, duration, suffix = '') {
    if (!element) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * (end - start) + start);
      
      // Formatting based on type
      if (suffix === 'g' || suffix === ' kg' || suffix === '%') {
        element.textContent = currentValue + suffix;
      } else if (suffix === '$') {
        element.textContent = '$' + currentValue;
      } else if (suffix === ' L') {
        element.textContent = currentValue.toLocaleString() + suffix;
      } else {
        element.textContent = currentValue.toLocaleString() + suffix;
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  function updateCalculator() {
    if (!sizeSlider || !ratioSlider || !dietSelect) return;

    const size = parseInt(sizeSlider.value);
    const ratio = parseInt(ratioSlider.value);
    const diet = dietSelect.value;

    // Display values
    if (valSizeLabel) valSizeLabel.textContent = `${size} ${size === 1 ? 'Person' : 'People'}`;
    if (valRatioLabel) valRatioLabel.textContent = `${ratio}%`;

    // Baseline stats calculations
    let dietMultiplier = 1.0;
    if (diet === 'vegan') dietMultiplier = 1.4;
    if (diet === 'vegetarian') dietMultiplier = 1.2;

    const carbonBase = size * (ratio / 100) * 19 * dietMultiplier;
    const waterBase = size * (ratio / 100) * 950 * dietMultiplier;
    const pesticideBase = size * (ratio / 100) * 240 * dietMultiplier;
    const economyBase = size * (ratio / 100) * 160;

    // Trigger beautiful smooth counting animations
    const prevCarbon = parseFloat(carbonResult ? carbonResult.textContent : 0) || 0;
    const prevWater = parseInt(waterResult ? waterResult.textContent.replace(/,/g, '') : 0) || 0;
    const prevPesticide = parseInt(pesticideResult ? pesticideResult.textContent : 0) || 0;
    const prevEconomy = parseInt(economyResult ? economyResult.textContent.replace(/\$/g, '') : 0) || 0;

    runCounterAnimation(carbonResult, prevCarbon, carbonBase, 800, ' kg');
    runCounterAnimation(waterResult, prevWater, waterBase, 800, ' L');
    runCounterAnimation(pesticideResult, prevPesticide, pesticideBase, 800, 'g');
    runCounterAnimation(economyResult, prevEconomy, economyBase, 800, '$');

    // 1. Dynamic Circular SVG progress circle
    if (progressCircle) {
      const maxCarbon = 150;
      const progressPercent = Math.min(carbonBase / maxCarbon, 1);
      const dashOffset = 251.2 - (251.2 * progressPercent);
      progressCircle.style.strokeDashoffset = dashOffset;
    }

    // 2. Dynamic rising wave cup element
    if (waterWave) {
      const maxWater = 8000;
      const waveHeightPercent = Math.min((waterBase / maxWater) * 100, 100);
      waterWave.style.height = `${waveHeightPercent}%`;
    }

    // 3. Carbon Equivalent text update
    if (equivalentText) {
      const treesEquivalent = (carbonBase / 22).toFixed(1); // 1 tree absorbs ~22kg CO2/year
      equivalentText.innerHTML = `🌟 Equivalent to planting <strong>${treesEquivalent}</strong> mature trees each year!`;
    }
  }

  // Attach sliders and dropdown listeners
  [sizeSlider, ratioSlider].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', updateCalculator);
    }
  });
  if (dietSelect) {
    dietSelect.addEventListener('change', updateCalculator);
  }

  // Initial update
  updateCalculator();

  // 5. ZIP CODE & CERTIFICATE SEARCH (SCREEN 4)
  const verifyZipInput = document.getElementById('verify-zip-input');
  const verifyZipBtn = document.getElementById('verify-zip-btn');
  const verifyBadgeArea = document.getElementById('verify-badge-area');

  if (verifyZipBtn && verifyZipInput && verifyBadgeArea) {
    verifyZipBtn.addEventListener('click', () => {
      const zip = verifyZipInput.value.trim();
      if (!/^\d{5}$/.test(zip)) {
        verifyBadgeArea.innerHTML = `
          <div style="color: var(--color-accent-brown); font-weight: 700; font-size: 0.9rem;">
            ⚠️ Please enter a valid 5-digit ZIP code.
          </div>
        `;
        return;
      }

      const isEven = parseInt(zip.charAt(4)) % 2 === 0;
      const localFarm = isEven ? 'Sunroot Organic Fields' : 'Green Valley Farm';
      
      verifyBadgeArea.innerHTML = `
        <div class="badge-glow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color: var(--color-primary); width: 48px; height: 48px;">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-linecap="round" stroke-linejoin="round"></path>
            <polyline points="22 4 12 14.01 9 11.01" stroke-linecap="round" stroke-linejoin="round"></polyline>
          </svg>
          <div class="badge-cert-name">Zone Verified: ${zip}</div>
          <div class="badge-cert-status">100% Eligible for Fast Delivery</div>
          <p style="font-size: 0.8rem; color: var(--color-text-dark); margin-top: 4px; max-width: 480px; margin-bottom: 0;">
            Sourced directly from <strong>${localFarm}</strong> (pesticide-free). Express dispatch available on Saturdays.
          </p>
        </div>
      `;
    });
  }

  // 6. REAL 3D TILT EFFECT FOR ".tilt-3d" ELEMENTS
  const tiltElements = document.querySelectorAll('.tilt-3d');
  tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((centerY - y) / centerY) * 10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// --- SCROLL REVEAL OBSERVER ---
function initScrollRevealObserver() {
  const options = {
    root: null, // relative to viewport
    rootMargin: '0px 0px -8% 0px', // trigger slightly before entering view
    threshold: 0.08 // trigger when 8% visible
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        self.unobserve(entry.target); // stop observing once shown
      }
    });
  }, options);

  // Observe all elements with class 'scroll-reveal'
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  renderShopProducts();
  renderFarmersList();
  renderBlogList();
});

if (document.readyState === 'interactive' || document.readyState === 'complete') {
  renderApp();
  renderShopProducts();
  renderFarmersList();
  renderBlogList();
}
