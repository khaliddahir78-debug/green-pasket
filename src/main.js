import './style.css';

// Image Proxy Utility to bypass Unsplash CDN blocks
function getProxyImageUrl(url) {
  if (!url) return '';
  if (url.includes('images.unsplash.com') && !url.includes('weserv.nl')) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
}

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
  { id: 8, name: 'Organic Broccoli', category: 'Fresh Produce', price: 3.99, desc: 'Fresh green florets, rich in fiber and antioxidants.', image: 'https://images.unsplash.com/photo-1576075796033-848c2a5f3696?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '500g' },

  // Category: Organic Pantry - 8 items
  { id: 9, name: 'Extra Virgin Olive Oil', category: 'Organic Pantry', price: 14.99, desc: 'First cold press organic olives from sustainable groves.', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '500ml' },
  { id: 10, name: 'Raw Wildflower Honey', category: 'Organic Pantry', price: 8.99, desc: 'Unfiltered, pure honey from organic bee sanctuaries.', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'limited harvest', grade: 'premium', unit: '350g' },
  { id: 11, name: 'Organic Brown Rice', category: 'Organic Pantry', price: 4.49, desc: 'Nutrient-rich, unpolished long grain organic rice.', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'gluten-free', availability: 'in stock', grade: 'standard', unit: '1kg' },
  { id: 12, name: 'Organic Rolled Oats', category: 'Organic Pantry', price: 3.99, desc: 'Whole grain organic oats perfect for a healthy breakfast.', image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '750g' },
  { id: 13, name: 'Organic Penne Pasta', category: 'Organic Pantry', price: 2.99, desc: 'Italian semolina organic pasta, bronze cut for sauce grip.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '500g' },
  { id: 14, name: 'Organic Tomato Sauce', category: 'Organic Pantry', price: 3.49, desc: 'Simmered organic vine tomatoes with fresh basil.', image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '400g' },
  { id: 15, name: 'Organic Green Lentils', category: 'Organic Pantry', price: 3.79, desc: 'High-fiber, organic lentils ideal for stews and salads.', image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'gluten-free', availability: 'in stock', grade: 'budget', unit: '500g' },
  { id: 16, name: 'Organic Chickpeas', category: 'Organic Pantry', price: 2.49, desc: 'Plump organic garbanzo beans, perfect for homemade hummus.', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '400g' },

  // Category: Dairy Alternatives - 4 items
  { id: 17, name: 'Organic Almond Milk', category: 'Dairy Alternatives', price: 4.29, desc: 'Creamy unsweetened milk pressed from organic raw almonds.', image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1L' },
  { id: 18, name: 'Organic Oat Milk', category: 'Dairy Alternatives', price: 3.99, desc: 'Smooth, naturally sweet barista-grade organic oat milk.', image: 'https://images.unsplash.com/photo-1553456558-aff63285bdd1?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1L' },
  { id: 19, name: 'Coconut Yogurt', category: 'Dairy Alternatives', price: 5.49, desc: 'Rich probiotic yogurt fermented from organic coconut cream.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '450g' },
  { id: 20, name: 'Vegan Cheese Alternative', category: 'Dairy Alternatives', price: 6.29, desc: 'Coconut oil and starch-based cheddar shreds, melts perfectly.', image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '200g' },

  // Category: Healthy Snacks - 6 items
  { id: 21, name: 'Organic Crispy Granola', category: 'Healthy Snacks', price: 6.49, desc: 'Baked organic oats, pumpkin seeds, and wildflower honey.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegetarian', availability: 'in stock', grade: 'standard', unit: '400g' },
  { id: 22, name: 'Organic Mixed Nuts', category: 'Healthy Snacks', price: 8.99, desc: 'Premium mix of almonds, cashews, and walnuts.', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '250g' },
  { id: 23, name: 'Dried Mango Slices', category: 'Healthy Snacks', price: 5.99, desc: 'Chewy unsweetened mango strips dried under solar ovens.', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '150g' },
  { id: 24, name: 'Protein Energy Bites', category: 'Healthy Snacks', price: 7.49, desc: 'Date-based balls packed with organic pea protein.', image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'high-protein', availability: 'in stock', grade: 'premium', unit: '6-pack' },
  { id: 25, name: 'Dark Chocolate Almonds', category: 'Healthy Snacks', price: 6.99, desc: 'Roasted organic almonds coated in 70% dark chocolate.', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegetarian', availability: 'in stock', grade: 'standard', unit: '200g' },
  { id: 26, name: 'Baked Apple Chips', category: 'Healthy Snacks', price: 4.99, desc: 'Dehydrated sweet apple slices with a pinch of cinnamon.', image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '100g' },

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
  { id: 1, title: 'How to Start Eating Organic Without Overspending', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80', summary: 'Eating clean does not have to be expensive. Learn how seasonal selections and planning save budgets.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'May 28, 2026', claps: 48, comments: [{ name: 'Sarah M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', text: 'This was incredibly helpful! The tips on rolled oats and lentils really cut my food bill down.', time: '2 days ago' }, { name: 'David K.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', text: 'Sticking to seasonal organic items has been a game-changer for my family budget. Highly recommend this post!', time: '1 day ago' }], paragraphs: ['Choosing organic food is a powerful step toward clean eating and supporting sustainable agriculture.', 'First, focus on buying seasonal organic fruits and organic vegetables.', 'Second, build your meals around organic pantry staples.', 'Finally, use our smart shopping assistant to receive personalized grocery recommendations.'] },
  { id: 2, title: 'What Should Be Inside a Weekly Organic Food Box?', tag: 'Subscription Guides', time: '5 min read', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', summary: 'Understanding the anatomy of a balanced seasonal produce box for families and fitness goals.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'May 25, 2026', claps: 74, comments: [{ name: 'Chloe R.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80', text: 'Love the breakdown! The 60-20-20 rule makes total sense.', time: '4 days ago' }], paragraphs: ['A weekly organic box is more than just a grocery delivery; it is a carefully planned selection of nutrition.', 'A premium box should contain roughly 60% fresh vegetables and greens, 20% seasonal fruits, and 20% healthy snacks or pantry essentials.', 'For fitness enthusiasts, the box should feature high-protein options.', 'Our smart meal planner makes it simple to integrate these ingredients.'] },
  { id: 3, title: 'Seasonal Organic Vegetables: What to Buy This Month', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80', summary: 'Discover the peak harvest fresh produce available right now from our farm partners.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'June 01, 2026', claps: 92, comments: [{ name: 'Liam P.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', text: 'Super fresh harvest updates are amazing.', time: '5 hours ago' }], paragraphs: ['Eating in harmony with the seasons ensures the highest nutritional value and the best flavor.', 'This month, local farmers are harvesting crisp carrots, baby spinach, and organic broccoli.', 'For warmer climates, organic tomatoes and cucumbers are ripening on the vines.', 'Keep an eye on our freshness alerts.'] },
  { id: 4, title: 'Organic Food vs. Regular Food: What Customers Should Know', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80', summary: 'Demystifying organic certification, transparent sourcing, and sustainable packaging.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'May 20, 2026', claps: 110, comments: [{ name: 'Nate T.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80', text: 'The soil-health aspect of organic growing is so often overlooked.', time: '1 week ago' }], paragraphs: ['The debate between organic and conventional groceries involves more than just nutrition.', 'Certified organic food is grown without synthetic fertilizers, chemical pesticides, or genetic modifications.', 'Transparent sourcing is critical.', 'Furthermore, our eco-friendly, sustainable packaging ensures that your healthy food delivery does not leave a trail of plastic waste.'] },
  { id: 5, title: '5 Easy Organic Meal Ideas for Busy Students', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', summary: 'Quick, nutritious meal suggestions using affordable organic groceries and meal kits.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'May 18, 2026', claps: 35, comments: [], paragraphs: ['College life is fast, and budget limits often push students toward low-quality fast food. However, student healthy food choices are simple to prepare when using basic organic meal kits.', 'Idea 1: Savory Lentil Bowls.', 'Idea 2: Oatmeal Fruit Cups.', 'Idea 3: Veggie Stir Fry.', 'Use our smart shopping assistant to receive personalized recommendations based on student budgets.'] },
  { id: 6, title: 'How We Choose Our Farm Partners', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80', summary: 'A look inside our strict audit process for local growers, soils, and sustainable packaging.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'May 15, 2026', claps: 88, comments: [{ name: 'Emma L.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80', text: 'This transparency is exactly why I chose GreenBasket.', time: '2 weeks ago' }], paragraphs: ['At GreenBasket, we do not buy from mystery warehouses.', 'Every local farmer in our network undergoes detailed soil and water testing.', 'We also prioritize sustainable packaging models and carbon-neutral transit.', 'Choosing GreenBasket supports local growers who care about soil health and biodiversity.'] },
  { id: 7, title: 'Why Organic Soil Health Matters More Than You Think', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=600&q=80', summary: 'The quality of your food is determined directly by the health of the soil in which it grows.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'May 10, 2026', claps: 52, comments: [], paragraphs: ['Healthy organic food starts deep within the earth.', 'Unlike standard farming which treats soil as a static medium to hold chemical fertilizers, organic farmers prioritize soil structure.', 'Choosing certified organic produce protects this rich underground ecology.'] },
  { id: 8, title: 'The Ultimate Guide to Storing Leafy Greens', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80', summary: 'Prevent spinach and lettuce from wilting with these highly effective storage strategies.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'May 08, 2026', claps: 41, comments: [{ name: 'Nate T.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80', text: 'Washing early was my mistake.', time: 'Yesterday' }], paragraphs: ['Leafy greens are loaded with active vitamins, but their high water content makes them prone to wilting.', 'The secret is simple: humidity control.', 'Never wash your greens until you are ready to prepare them.'] },
  { id: 9, title: '10 Quick Healthy College Lunches', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', summary: 'Easy-to-pack, highly nutritious lunches that busy students can whip up in ten minutes.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'May 05, 2026', claps: 32, comments: [], paragraphs: ['Being a student usually means balancing demanding schedules with tight budgets.', 'Try simple Mediterranean wrap combinations.', 'Another quick meal prep option is pre-cooking grains.'] },
  { id: 10, title: 'Decoding Labels: Natural vs. Organic', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80', summary: 'Do not be fooled by marketing words. Learn the legal differences behind grocery labels.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'May 03, 2026', claps: 65, comments: [], paragraphs: ['Strolling through grocery store aisles can be confusing.', 'The word "Natural" is widely unregulated.', 'In contrast, "Certified Organic" is legally audited.'] },
  { id: 11, title: 'How to Meal Prep for a High-Protein Vegan Diet', tag: 'Subscription Guides', time: '6 min read', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80', summary: 'A structured meal prepping template to hit protein targets entirely on organic plant-based ingredients.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'April 30, 2026', claps: 77, comments: [], paragraphs: ['Hitting high-protein targets on a vegan diet is highly achievable without relying on heavy artificial supplements.', 'Lentils, chickpeas, chia seeds, and leafy greens offer natural, easily absorbed protein building blocks.', 'A subscription box makes it simple to automate organic sourcing.'] },
  { id: 12, title: 'Sustainable Farming: Regenerative Practices', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80', summary: 'Go beyond sustainability. Discover how regenerative growers rebuild healthy ecosystems.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'April 28, 2026', claps: 83, comments: [], paragraphs: ['Regenerative agriculture works in harmony with natural cycles to capture carbon, retain rainfall, and stimulate soil biodiversity.', 'Key methods include cover cropping, zero-till planting, and integrated natural composting.', 'GreenBasket partner orchards practice soil-regeneration farming.'] },
  { id: 13, title: 'Is Organic Honey Really Different?', tag: 'Organic Science', time: '4 min read', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80', summary: 'Demystifying wildflower honey sourcing, organic bee habitats, and pure filtration.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'April 25, 2026', claps: 59, comments: [], paragraphs: ['Honey seems simple, but its purity depends heavily on the chemical exposure of the hive.', 'Organic wildflower honey comes from bee colonies located in large pesticide-free regions.', 'Organic filtration retains natural pollen and minerals.'] },
  { id: 14, title: 'Affordable Superfoods Already at Home', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80', summary: 'Forget expensive powder packets. These affordable grocery staples pack powerful wellness gains.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'April 22, 2026', claps: 68, comments: [], paragraphs: ['Premium lifestyle blogs push expensive seeds and green powders, but healthy eating should be simple.', 'Lentils are rich in fiber and iron.', 'Organic rolled oats and baby spinach are other low-cost, nutrient-dense powerhouses.'] },
  { id: 15, title: 'Spring Harvest: What is Ripening Now', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', summary: 'A quick tour of the sweet, crisp fresh crops coming out of local fields this season.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'April 19, 2026', claps: 47, comments: [], paragraphs: ['Spring brings a beautiful wave of green harvest as local fields wake up.', 'Crisp organic broccoli, peas, and radishes are at their peak sweetness.', 'Letting seasonal yields shape your weekly grocery choices ensures the highest level of flavor.'] },
  { id: 16, title: 'Healthy Cooking 101: Cooking Oils', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80', summary: 'From smoke points to extraction methods, find the best certified organic oil for your kitchen.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'April 17, 2026', claps: 71, comments: [], paragraphs: ['Not all cooking oils are built equally.', 'Extra virgin olive oil is perfect for cold dressings.', 'For hot stir-fries, organic coconut oil provides stable structures.'] },
  { id: 17, title: 'Perfect Gym Recovery Snack Basket', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80', summary: 'Fuel your active body with organic carbohydrates, proteins, and minerals post-workout.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'April 14, 2026', claps: 53, comments: [], paragraphs: ['Fitness goals require clean nutrition.', 'A recovery snack should combine quick-absorbing sugars from organic bananas with plant proteins.', 'Pre-packaging your post-workout snack baskets saves time.'] },
  { id: 18, title: 'From Farm to Door: Food Miles Explored', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80', summary: 'The carbon impact of grocery transit and how carbon-neutral routes decrease emission levels.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'April 12, 2026', claps: 79, comments: [], paragraphs: ['Most store-bought groceries travel thousands of miles before reaching your plate.', 'GreenBasket operates on local sourcing, shortening supply routes.', 'Combining green transit routes with nearby orchards guarantees fresh delivery.'] },
  { id: 19, title: 'Our Move to 100% Eco-Friendly Packing', tag: 'Sourcing Standards', time: '4 min read', image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80', summary: 'How biodegradable crates and cellulose wraps eliminate plastic waste from transit.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'April 09, 2026', claps: 95, comments: [], paragraphs: ['Providing healthy food delivery is only half the journey.', 'We pack produce inside biodegradable paper molds, organic mesh sleeves, and compostable cellulose wraps.', 'Ditching disposable containers ensures your clean lifestyle avoids leaving a trace.'] },
  { id: 20, title: 'The History of Organic Farming Movements', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80', summary: 'A look back at the pioneers who rejected chemical agricultural trends in the mid-20th century.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'April 06, 2026', claps: 61, comments: [], paragraphs: ['Chemical agricultural expansion after WWII promised quick yields but carried massive concerns.', 'Pioneering agronomists noticed these threats early and pushed back.', 'Understanding these history roots underscores that organic eating is not a modern fad.'] },
  { id: 21, title: 'Winter Warmers: Nutritious Organic Soups', tag: 'Seasonal Eating', time: '4 min read', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', summary: 'Satisfying, high-fiber soups using root vegetables and lentils to warm cold winter nights.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'April 03, 2026', claps: 50, comments: [], paragraphs: ['When temperatures drop, warm soups made of fresh seasonal produce provide cozy, highly digestible comfort.', 'Blend seasonal carrots, sweet onions, and red lentils for a nutrient-dense soup.', 'Soup prep is also highly budget-friendly.'] },
  { id: 22, title: 'Kitchen Counter Herbs Grow Guide', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80', summary: 'Grow organic basil, mint, and rosemary on your windowsill with simple household care.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'March 30, 2026', claps: 84, comments: [], paragraphs: ['Window herb growing is a beautiful, aromatic way to add fresh, pesticide-free flavor.', 'Basil and mint thrive under indirect sunlight.', 'Harvesting fresh sprigs right from your kitchen counter ensures zero packaging waste.'] },
  { id: 23, title: 'Why We Avoid Synthetic Preservatives', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', summary: 'The science behind industrial shelf-stabilizers and how fresh meal kits safeguard clean eating.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'March 28, 2026', claps: 73, comments: [], paragraphs: ['Supermarket meal kits rely on heavy chemical stabilizers.', 'These chemical additions can irritate digestive systems.', 'GreenBasket relies on direct, fresh farm delivery to protect your health.'] },
  { id: 24, title: '5 Pantry Staples That Save College Budgets', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80', summary: 'Stock these five certified organic ingredients to cook versatile, high-nutrition college meals.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'March 25, 2026', claps: 66, comments: [], paragraphs: ['College life is fast, and fast food is easy.', 'Grains like brown rice and rolled oats offer energy-dense breakfast and dinner bases.', 'Combine them with green lentils and wildflower honey.'] },
  { id: 25, title: 'Crop Rotation and Biodiversity Benefits', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1506484381205-f7945653044d?auto=format&fit=crop&w=600&q=80', summary: 'The biological reasons behind field rotations and how they prevent agricultural pests naturally.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'March 22, 2026', claps: 89, comments: [], paragraphs: ['Supermarket farming relies on monoculture fields.', 'Organic farming cycles crops naturally.', 'This biodiverse soil cycle disrupts pest lifecycles.'] },
  { id: 26, title: 'The Benefits of CSA Cooperatives', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80', summary: 'Discover how shared agricultural risk builds stable local farmer economies and healthy harvests.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'March 19, 2026', claps: 91, comments: [], paragraphs: ['Community Supported Agriculture (CSA) creates a direct bond between growers and households.', 'Subscribing early provides growers with the capital needed for seeds.', 'In return, families receive direct access to peak-season crops.'] },
  { id: 27, title: 'Summer Refreshers: Cold-Pressed Organic Drinks', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', summary: 'Hydrating, low-sugar organic blends using cucumber, strawberries, and windows mint.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'March 16, 2026', claps: 55, comments: [], paragraphs: ['Warm summer weather calls for crisp, cold beverages.', 'Blend seasonal strawberries, cucumbers, and windows mint for a refreshing sugar-free drink.', 'Cold-pressing preserves active enzymes and vitamins.'] },
  { id: 28, title: 'Why Organic Tomatoes Taste Sweeter', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80', summary: 'Discover the chemical reasons why organic farming yields intense vegetable flavor profiles.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'March 14, 2026', claps: 97, comments: [], paragraphs: ['Everyone agrees: vine-ripened organic tomatoes carry intense, savory sweetness.', 'Conventional farming pumps crops with water to increase weight.', 'Organic farming emphasizes rich compost.'] },
  { id: 29, title: 'Reduce Food Waste in a Small Household', tag: 'Budget Tips', time: '4 min read', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80', summary: 'Five practical kitchen techniques to save food from going bad and maximize your budget.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'March 11, 2026', claps: 70, comments: [], paragraphs: ['A third of global food production is thrown away.', 'Try simple freezing routines.', 'Use smart meal planning to align grocery items.'] },
  { id: 30, title: 'Guide to Organic Window Fermentations', tag: 'Seasonal Eating', time: '4 min read', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80', summary: 'A simple tutorial to ferment sauerkraut and pickles safely on your kitchen counter.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'March 08, 2026', claps: 78, comments: [], paragraphs: ['Fermentation is an ancient preservation method.', 'Sauerkraut requires only organic cabbage and raw sea salt.', 'Windowsill fermentation is a rewarding, clean process.'] },
  { id: 31, title: 'The Psychology of Mindful Clean Eating', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80', summary: 'Explore how slow, attentive dining builds positive digestive states and culinary appreciation.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'March 05, 2026', claps: 85, comments: [], paragraphs: ['Eating healthy is about more than just matching calories.', 'Slowing down, turning off digital screens, and appreciating farm sourcing transforms daily dining.', 'Attentive eating signals relaxation to our nervous systems.'] },
  { id: 32, title: 'Gluten-Free Oats: What Celiac Readers Should Know', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80', summary: 'Unveiling cross-contamination risks and the legal difference behind clean oat standards.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'March 02, 2026', claps: 44, comments: [], paragraphs: ['Oats are naturally gluten-free grains, yet conventional harvesting machinery frequently handles wheat.', 'This shared sorting chain causes micro-contamination.', 'Certified organic gluten-free oats rely on dedicated fields.'] },
  { id: 33, title: 'The Rise of Plant-Based Burger Kits', tag: 'Subscription Guides', time: '4 min read', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', summary: 'Discover how meal kits make wholesome, plant-based burger creations simple for fast home meals.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'Feb 28, 2026', claps: 59, comments: [], paragraphs: ['Tired of processed fast-food patties?', 'Mix brown lentils, pumpkin seeds, and organic spices.', 'Our plant-based meal kits arrive pre-portioned.'] },
  { id: 34, title: 'Pantry Spices That Fight Inflammation', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1623855244697-5d8fbe9c7892?auto=format&fit=crop&w=600&q=80', summary: 'From active curcumins to gingerols, unlock the anti-inflammatory science inside your herb jars.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Feb 25, 2026', claps: 81, comments: [], paragraphs: ['Window sill herbs and pantry spices carry powerful medicinal values.', 'Turmeric contains active curcumins.', 'Adding black pepper significantly aids curcumin absorption.'] },
  { id: 35, title: 'Apple Orchard Audits: Organic Standards', tag: 'Sourcing Standards', time: '4 min read', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', summary: 'Soil tests, orchard isolation distances, and insect control networks explained.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'Feb 22, 2026', claps: 67, comments: [], paragraphs: ['Certified organic apple growers undergo strict, multi-year farm audits.', 'Orchards require active isolation boundaries.', 'Growers rely on natural beneficial insects.'] },
  { id: 36, title: 'The Sourcing Behind Ethical Bananas', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80', summary: 'A look inside fair-trade contracts, soil protection, and packaging transparency.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'GreenBasket Farm Coordinator' }, date: 'Feb 19, 2026', claps: 72, comments: [], paragraphs: ['Bananas are everyday staples, yet conventional imports carry high rates of chemical treatment.', 'GreenBasket enforces strict fair-trade farm contracts.', 'Sourcing bananas from certified, agro-forestry farms preserves local soil biology.'] },
  { id: 37, title: 'Why Strawberries Top Pesticide Lists', tag: 'Organic Science', time: '6 min read', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', summary: 'The biological structure that absorbs chemicals and why organic berries are critical for clean diets.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Feb 16, 2026', claps: 104, comments: [], paragraphs: ['Unlike fruits protected by heavy skins, strawberries carry external seeds.', 'Conventional strawberry farming sprays crops heavily.', 'Choosing organic strawberries completely eliminates this chemical risk.'] },
  { id: 38, title: 'Hydration Hacks: The Power of Cucumbers', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=600&q=80', summary: 'With 95% water content, cucumbers offer essential minerals and silica for healthy skin.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Feb 13, 2026', claps: 49, comments: [], paragraphs: ['Staying hydrated requires more than drinking water.', 'Cucumbers carry 95% moisture combined with silica and active skin-supporting antioxidants.', 'Slice fresh organic cucumbers with peel intact.'] },
  { id: 39, title: 'Antioxidants Explored: Green Broccoli', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1576075796033-848c2a5f3696?auto=format&fit=crop&w=600&q=80', summary: 'The cancer-preventative science of sulforaphanes and how light steaming protects active compounds.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Feb 10, 2026', claps: 88, comments: [], paragraphs: ['Broccoli is a nutritional champion carrying active sulforaphanes.', 'Boiling broccoli destroys these delicate compounds.', 'Certified organic broccoli yields higher levels of mineral density.'] },
  { id: 40, title: 'Dairy Alternatives: Fermented Coconut Yogurt', tag: 'Subscription Guides', time: '4 min read', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', summary: 'Smooth, creamy probiotics without standard milk allergy or gut discomfort.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Feb 07, 2026', claps: 61, comments: [], paragraphs: ['Many shoppers suffer from dairy sensitivities.', 'Fermented coconut yogurt contains active plant probiotics.', 'Organic coconut yogurt avoids standard chemical stabilizers.'] },
  { id: 41, title: 'Vegan Cheese: Cashews Mimic Dairy Melt', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&q=80', summary: 'The biochemical magic behind plant fats, starch structures, and dynamic baking melt.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Feb 04, 2026', claps: 79, comments: [], paragraphs: ['Conventional vegan cheese alternatives use cheap oils and starches.', 'Artisanal organic vegan cheese relies on fermented cashew bases.', 'Adding plant starches gives cashew cheese its stable elastic structure.'] },
  { id: 42, title: 'Energy Granola: Smart Carbohydrates', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', summary: 'Baked organic grains, pumpkin seeds, and wildflower honey to fuel athletic performance.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Feb 01, 2026', claps: 50, comments: [], paragraphs: ['Gym workouts require slow-release energy.', 'Homemade organic granola combines oats, chia seeds, and raw honey.', 'Pair granola with plant milks.'] },
  { id: 43, title: 'Brain Foods: Why Nuts Keep Focus Sharp', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', summary: 'Unveiling the brain-boosting power of omega-3 fats inside raw cashews and walnuts.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Jan 28, 2026', claps: 68, comments: [], paragraphs: ['Studying for exams demands long hours of cognitive focus.', 'Walnuts carry rich omega-3 essential fatty acids.', 'Ditch artificial candies; snacking on organic mixed nuts provides continuous, calm focus.'] },
  { id: 44, title: 'Window Microgreens: Harvest in 7 Days', tag: 'Seasonal Eating', time: '3 min read', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80', summary: 'Grow tiny vegetable shoots packed with 40x more nutrients than mature leaves.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'Jan 25, 2026', claps: 87, comments: [], paragraphs: ['Microgreens are young seedling crops.', 'Sow organic seeds in shallow windowsill containers.', 'In exactly one week, harvest nutrient-dense greens.'] },
  { id: 45, title: 'Mindful Food Plating: Immersive Dining', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', summary: 'How visual plating and food aesthetics actively improve digestive response and appetite.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Jan 22, 2026', claps: 74, comments: [], paragraphs: ['Digestion begins in the eyes.', 'Organizing colors, shapes, and textures on a plate signals safety.', 'Practicing mindful food presentation creates calm dining moments.'] },
  { id: 46, title: 'Dark Chocolate Power: Organic Cocoa', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', summary: 'The science behind cacao flavonoids and how organic beans protect active antioxidants.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Environmental Scientist' }, date: 'Jan 19, 2026', claps: 92, comments: [], paragraphs: ['Cocoa is one of nature’s richest sources of active flavonoids.', 'Conventional dark chocolate undergoes chemical processing.', 'Certified organic, cold-processed dark chocolate preserves natural structures.'] },
  { id: 47, title: 'Dehydrated Fruit Snacks vs. Fruit Bars', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=600&q=80', summary: 'Decoding supermarket labels: why raw dehydrated apples avoid hidden cane sugars.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Jan 16, 2026', claps: 55, comments: [], paragraphs: ['Commercial fruit bars claim to be 100% natural, yet they are packed with concentrated fruit syrups.', 'Simple dehydrated organic apple chips completely avoid added sugars.', 'Dehydrated fruit snacks offer quick, low-calorie energy boosts.'] },
  { id: 48, title: 'Lavender: Natural Pest Deterrence', tag: 'Sourcing Standards', time: '5 min read', image: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=600&q=80', summary: 'Discover how biodiverse partner orchards utilize aromatic lavender instead of synthetic chemical sprays.', author: { name: 'khalid khayr', avatar: '/khalid_khayr.jpg', role: 'Agronomist & Farmer Partner' }, date: 'Jan 12, 2026', claps: 81, comments: [], paragraphs: ['Industrial farms dump chemicals across fields to kill insect populations.', 'Our partner gardens grow aromatic lavender alongside fruit crops.', 'Sourcing orchards that prioritize biodiversity ensures your clean fruits support healthy, organic farms.'] },
  { id: 49, title: 'Kitchen Ergonomics: Fresh Prep Stations', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80', summary: 'Organize your kitchen boards, wash bowls, and storage containers for seamless dinner prep.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Jan 09, 2026', claps: 63, comments: [], paragraphs: ['Cluttered kitchens cause high stress.', 'Structure prep stations systematically.', 'Organized kitchen ergonomics speeds up food preparation.'] },
  { id: 50, title: 'Sustainable Curries: Wholesome Dinners', tag: 'Student Healthy Foods', time: '5 min read', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=600&q=80', summary: 'Simmer organic chickpea curries loaded with vitamins, plant proteins, and warm spices.', author: { name: 'Hamzah BASHAR', avatar: '/hamzah_bashar.jpg', role: 'Organic Nutritionist' }, date: 'Jan 06, 2026', claps: 96, comments: [], paragraphs: ['Warm curries made with seasonal greens and legumes offer rich plant proteins.', 'Blend chickpeas, organic coconut cream, and spices.', 'Curry prepping is simple and packs beautifully.'] }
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

// Convert all mock databases to use the proxied URLs
PRODUCTS.forEach(p => {
  if (p.image) p.image = getProxyImageUrl(p.image);
});
FARMERS.forEach(f => {
  if (f.image) f.image = getProxyImageUrl(f.image);
});
ARTICLES.forEach(a => {
  if (a.image) a.image = getProxyImageUrl(a.image);
  if (a.author && a.author.avatar) {
    a.author.avatar = getProxyImageUrl(a.author.avatar);
  }
  if (a.comments) {
    a.comments.forEach(c => {
      if (c.avatar) c.avatar = getProxyImageUrl(c.avatar);
    });
  }
});

// --- APP STATE ---
let currentUser = JSON.parse(localStorage.getItem('greenbasket_user')) || null;
let accountSubTab = 'overview';
let currentTab = 'home';
let basket = [];
let checkoutStep = 1; // 1: review, 2: delivery, 3: payment, 3.5: loading, 4: success
let appliedPromoCode = '';
let appliedDiscount = 0; // percentage, e.g. 0.15 for 15%
let freeShippingPromo = false;
let selectedPackaging = 'mesh'; // 'mesh', 'crate', 'jars'
let selectedDeliveryDate = 'Today';
let selectedDeliverySlot = 'Morning (8AM - 12PM)';
let checkoutInfo = {
  name: '',
  phone: '',
  address: '',
  notes: ''
};
let paymentCardInfo = {
  number: '',
  name: '',
  expiry: '',
  cvv: ''
};
let shopFilters = {
  category: 'all',
  diet: 'all',
  origin: 'all',
  price: 'all',
  availability: 'all',
  search: ''
};

// --- AI PLANNER STATE ---
let plannerWizardStep = 1;
let plannerIsQuizMode = true; 
let plannerIsScanning = false;
let plannerGeneratedPlan = null;
let plannerConfig = {
  diet: 'vegetarian',
  goal: 'clean-eating',
  meals: '3',
  budget: 60,
  allergies: [],
  categories: ['Fresh Produce', 'Organic Pantry']
};
let plannerTuningLogs = [];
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
let activeSubscription = null;
let boxCustomizations = { excludedIds: [], preferredIds: [] };
let selectedProductForModal = null;
let selectedArticleForModal = null;

// --- FARMERS APP STATE ---
let farmersActiveTab = 'growers';
let farmersSearch = '';
let selectedFarmerForModal = null;
let sowingSeason = 'spring';
let farmersBookingPass = null;
let bookingWizardStep = 1;
let bookingSelectedFarmId = 1;
let bookingSelectedExperience = 'tour';
let bookingSelectedDay = null;
let bookingSelectedSlot = null;
let bookingCalendarYear = 2026;
let bookingCalendarMonth = 5; // June
let activeBookings = [
  {
    id: 1,
    farmId: 1,
    farmName: 'Green Valley Farm',
    location: 'Green Valley, Local County',
    date: '2026-06-13',
    timeSlot: 'Morning Tour (9:00 AM - 11:30 AM)',
    guestsCount: 2,
    email: 'visitor@greenbasket.com',
    ticketCode: 'GBF-728193',
    experience: 'ladybug',
    experienceName: '🐞 Ladybug Release Experience'
  }
];


// --- ACCOUNT PAGE RENDERING HELPERS ---
function renderAccountSubTabContent() {
  if (accountSubTab === 'overview') {
    let boxHTML = '';
    if (activeSubscription) {
      const statusText = activeSubscription.status === 'active' ? 'Active • Next Sat' : 'Paused';
      const statusClass = activeSubscription.status === 'active' ? 'status-active-badge' : 'status-paused-badge';
      boxHTML = `
        <div style="background: var(--color-bg-cream); border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
          <div>
            <div style="font-weight: 800; color: var(--color-primary); font-size: 1.05rem;">📦 ${activeSubscription.size} ${activeSubscription.diet} Box</div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); font-weight: 700; margin-top: 4px;">Delivered ${activeSubscription.frequency} on ${activeSubscription.day}s</div>
          </div>
          <span style="font-size: 0.72rem; font-weight: 800; padding: 5px 12px; border-radius: 50px; text-transform: uppercase;" class="${statusClass}">${statusText}</span>
          <button class="btn btn-secondary" data-subtab="subscription" style="font-size: 0.75rem; padding: 6px 14px; border-radius: 20px; font-weight: 700;">Manage</button>
        </div>
      `;
    } else {
      boxHTML = `
        <div style="background: var(--color-bg-cream); border: 1.5px dashed var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-lg); text-align: center;">
          <span style="font-size: 2.2rem; display:block; margin-bottom: 8px;">📦</span>
          <div style="font-weight: 800; color: var(--color-primary); font-size: 0.95rem;">No Active Weekly Sourced Box</div>
          <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 6px 0 14px 0; line-height: 1.4;">Subscribe to a custom weekly organic harvest box and start earning green seeds.</p>
          <button class="btn btn-primary" data-tab="subscriptions" style="font-size: 0.75rem; padding: 8px 18px; border-radius: 30px; font-weight: 800;">Configure My Box</button>
        </div>
      `;
    }

    return `
      <div style="display: flex; flex-direction: column; gap: var(--spacing-lg);">
        <p style="margin: 0; font-size: 0.92rem; color: var(--color-text-dark); line-height: 1.5;">
          Hello, <strong>${currentUser.name.split(' ')[0]}</strong>! Welcome back to your local food delivery workspace. All options sync directly to your weekly farm packages.
        </p>

        <!-- Loyalty Reward Points Bar -->
        <div style="background: #fff; border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); box-shadow: var(--shadow-sm);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-size: 0.8rem; font-weight: 800; color: var(--color-primary); text-transform: uppercase;">🌱 Organic Seeds Level</span>
            <span style="font-size: 0.85rem; font-weight: 800; color: var(--color-accent-brown);">380 / 500 XP</span>
          </div>
          <div style="width: 100%; height: 12px; background: var(--color-border); border-radius: 10px; overflow: hidden; position: relative;">
            <div style="width: 76%; height: 100%; background: linear-gradient(to right, var(--color-primary), var(--color-secondary)); border-radius: 10px; transition: width 0.5s ease;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.72rem; color: var(--color-text-muted); margin-top: 6px; font-weight: 700;">
            <span>Explorer Tier</span>
            <span>Next Goal: Green Champion (120 XP remaining)</span>
          </div>
        </div>

        <!-- Footprint Stats HUD -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--spacing-md);">
          <div style="background: var(--color-primary-light); border: 1.5px solid rgba(1, 45, 26, 0.08); border-radius: var(--border-radius-md); padding: var(--spacing-md); text-align: center;">
            <span style="font-size: 1.8rem; display:block; margin-bottom: 4px;">🌍</span>
            <div style="font-size: 1.25rem; font-weight: 900; color: var(--color-primary); margin: 2px 0;">34.2 kg</div>
            <div style="font-size: 0.72rem; font-weight: 800; color: var(--color-text-muted); text-transform: uppercase;">CO2 Preserved</div>
          </div>
          <div style="background: rgba(170, 204, 145, 0.15); border: 1.5px solid rgba(170, 204, 145, 0.3); border-radius: var(--border-radius-md); padding: var(--spacing-md); text-align: center;">
            <span style="font-size: 1.8rem; display:block; margin-bottom: 4px;">💧</span>
            <div style="font-size: 1.25rem; font-weight: 900; color: var(--color-secondary); margin: 2px 0;">1,420 L</div>
            <div style="font-size: 0.72rem; font-weight: 800; color: var(--color-text-muted); text-transform: uppercase;">Water Saved</div>
          </div>
          <div style="background: var(--color-bg-cream); border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); text-align: center;">
            <span style="font-size: 1.8rem; display:block; margin-bottom: 4px;">🚜</span>
            <div style="font-size: 1.25rem; font-weight: 900; color: var(--color-accent-brown); margin: 2px 0;">3 Farms</div>
            <div style="font-size: 0.72rem; font-weight: 800; color: var(--color-text-muted); text-transform: uppercase;">Partners Supported</div>
          </div>
        </div>

        <h4 style="font-family: var(--font-headings); font-weight: 800; color: var(--color-primary); margin: 10px 0 0 0; font-size: 1.05rem;">Weekly Harvest Settings</h4>
        ${boxHTML}
      </div>
    `;
  } else if (accountSubTab === 'profile') {
    return `
      <form id="profile-edit-form" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-name" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Full Name</label>
            <input type="text" id="edit-name" value="${currentUser.name}" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-email" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Email Address</label>
            <input type="email" id="edit-email" value="${currentUser.email}" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-phone" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Phone Number</label>
            <input type="text" id="edit-phone" value="${currentUser.phone || ''}" placeholder="+1 (555) 123-4567" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px; position: relative;">
            <label for="edit-password" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Change Password</label>
            <input type="password" id="edit-password" placeholder="••••••••" style="padding: 12px; padding-right: 40px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" />
            <button type="button" class="password-toggle-btn" aria-label="Toggle password visibility" style="position: absolute; right: 12px; top: 38px; border: none; background: transparent; cursor: pointer;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px; color: var(--color-text-muted);"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </button>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="align-self: flex-start; padding: 12px 30px; font-weight: 800; border-radius: 50px; margin-top: 10px; display: flex; align-items: center; gap: 10px;">
          <span class="btn-text">Save Profile Settings</span>
          <div class="spinner-btn" style="display: none;"></div>
        </button>
      </form>
    `;
  } else if (accountSubTab === 'subscription') {
    if (!activeSubscription) {
      return `
        <div style="text-align: center; padding: var(--spacing-xl); background: var(--color-bg-cream); border-radius: var(--border-radius-md); border: 1.5px dashed var(--color-border);">
          <span style="font-size: 3rem; display:block; margin-bottom: 12px;">📦</span>
          <div style="font-weight: 800; color: var(--color-primary); font-size: 1.1rem; margin-bottom: 6px;">No Active Box Found</div>
          <p style="color: var(--color-text-muted); font-size: 0.85rem; max-width: 320px; margin: 0 auto 20px auto; line-height: 1.4;">Configure your direct delivery frequency, select diet options, and build a beautiful organic box.</p>
          <button class="btn btn-primary" data-tab="subscriptions" style="border-radius: 50px; padding: 10px 24px; font-weight: 800;">Configure My Weekly Box</button>
        </div>
      `;
    }

    const isPaused = activeSubscription.status === 'paused';

    return `
      <div style="display: flex; flex-direction: column; gap: var(--spacing-lg);">
        <div style="background: var(--color-bg-cream); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--spacing-md);">
          <div>
            <span style="font-size: 0.68rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display:block;">Active Package</span>
            <span style="font-weight: 800; color: var(--color-primary); font-size: 1.15rem; display:block; margin-top: 2px;">${activeSubscription.size} Box</span>
            <span style="font-size: 0.78rem; font-weight: 700; color: var(--color-accent-brown);">${activeSubscription.diet} Sourcing</span>
          </div>
          <div>
            <span style="font-size: 0.68rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display:block;">Interval Frequency</span>
            <span style="font-weight: 800; color: var(--color-text-dark); font-size: 1rem; display:block; margin-top: 2px;">Every ${activeSubscription.frequency === 'weekly' ? 'Week' : activeSubscription.frequency === 'biweekly' ? '2 Weeks' : 'Month'}</span>
            <span style="font-size: 0.78rem; font-weight: 700; color: var(--color-primary);">Deliveries on ${activeSubscription.day}s</span>
          </div>
          <div>
            <span style="font-size: 0.68rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display:block;">Status</span>
            <span style="font-weight: 800; font-size: 1.05rem; display:inline-block; margin-top: 4px; padding: 3px 10px; border-radius: 50px; text-transform: uppercase; font-size:0.7rem;" class="${activeSubscription.status === 'active' ? 'status-active-badge' : 'status-paused-badge'}">
              ${activeSubscription.status}
            </span>
          </div>
        </div>

        <div style="border-top: 1px solid var(--color-border); padding-top: var(--spacing-md); display: flex; gap: 12px; flex-wrap: wrap;">
          <button id="dash-pause-sub-btn" class="btn btn-secondary" style="border-radius: 50px; font-weight: 800; font-size: 0.85rem; padding: 10px 24px; color: var(--color-primary);">
            ${isPaused ? '▶ Resume Deliveries' : '⏸ Pause Subscription'}
          </button>
          <button id="dash-change-freq-btn" class="btn btn-secondary" style="border-radius: 50px; font-weight: 800; font-size: 0.85rem; padding: 10px 24px; color: var(--color-text-dark);">
            🔄 Cycle Frequency
          </button>
          <button id="dash-cancel-sub-btn" class="btn btn-secondary" style="border-radius: 50px; font-weight: 800; font-size: 0.85rem; padding: 10px 24px; color: var(--color-accent-brown); margin-left: auto;">
            🗑 Cancel Subscription
          </button>
        </div>
      </div>
    `;
  } else if (accountSubTab === 'address') {
    return `
      <form id="address-edit-form" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--spacing-md);">
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-street" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Street Address</label>
            <input type="text" id="edit-street" value="${currentUser.address || ''}" placeholder="123 Farm Meadow Lane" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-suite" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Apt / Suite</label>
            <input type="text" id="edit-suite" value="${currentUser.suite || ''}" placeholder="Apt 4B" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" />
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: var(--spacing-md);">
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-city" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">City</label>
            <input type="text" id="edit-city" value="${currentUser.city || ''}" placeholder="Eco Valley" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-state" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">State</label>
            <input type="text" id="edit-state" value="${currentUser.state || ''}" placeholder="CA" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <label for="edit-zip" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">ZIP Code</label>
            <input type="text" id="edit-zip" value="${currentUser.zip || ''}" placeholder="94010" style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem;" required />
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 6px;">
          <label for="edit-notes" style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-dark);">Special Delivery Instructions</label>
          <textarea id="edit-notes" placeholder="e.g., Leave behind the side gate if not home..." style="padding: 12px; border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); font-size: 0.9rem; min-height: 80px; resize: vertical;">${currentUser.notes || ''}</textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="align-self: flex-start; padding: 12px 30px; font-weight: 800; border-radius: 50px; margin-top: 10px; display: flex; align-items: center; gap: 10px;">
          <span class="btn-text">Save Shipping Address</span>
          <div class="spinner-btn" style="display: none;"></div>
        </button>
      </form>
    `;
  } else if (accountSubTab === 'orders') {
    const mockOrders = [
      { id: 'GB-9821', date: '2026-05-24', items: 'Custom Harvest Box (Standard)', total: '$42.50', status: 'Delivered' },
      { id: 'GB-9502', date: '2026-05-10', items: 'Organic Apples, Mixed Nuts, Vegan Cheese', total: '$19.76', status: 'Delivered' },
      { id: 'GB-9114', date: '2026-04-26', items: 'Custom Harvest Box + Honey', total: '$51.49', status: 'Delivered' }
    ];

    return `
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.85rem;">
          <thead>
            <tr style="border-bottom: 2px solid var(--color-border); color: var(--color-primary); font-weight: 800; font-size: 0.78rem; text-transform: uppercase;">
              <th style="padding: 12px 8px;">Order Code</th>
              <th style="padding: 12px 8px;">Delivery Date</th>
              <th style="padding: 12px 8px;">Sourced Items</th>
              <th style="padding: 12px 8px;">Total Sourced</th>
              <th style="padding: 12px 8px; text-align: right;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${mockOrders.map(ord => `
              <tr style="border-bottom: 1px solid var(--color-border); font-weight: 700; color: var(--color-text-dark);">
                <td style="padding: 14px 8px; color: var(--color-secondary); font-family: monospace;">#${ord.id}</td>
                <td style="padding: 14px 8px;">${ord.date}</td>
                <td style="padding: 14px 8px; font-weight: 500; color: var(--color-text-muted);">${ord.items}</td>
                <td style="padding: 14px 8px;">${ord.total}</td>
                <td style="padding: 14px 8px; text-align: right;">
                  <span style="font-size: 0.7rem; font-weight: 800; color: var(--color-primary); background: var(--color-primary-light); padding: 3px 10px; border-radius: 20px;">
                    ✔ ${ord.status}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
  return '';
}

function renderAccountPageContent() {
  if (!currentUser) {
    return `
      <div style="max-width: 550px; margin: 60px auto; text-align: center; padding: var(--spacing-xl); background: rgba(255, 255, 255, 0.85); border: 1px solid var(--color-border); border-radius: var(--border-radius-xl); box-shadow: var(--shadow-md); backdrop-filter: blur(10px);">
        <span style="font-size: 4rem; display: block; margin-bottom: 20px; animation: floatAnim 3s infinite ease-in-out;">🔒</span>
        <h3 style="font-family: var(--font-headings); font-weight: 800; font-size: 1.6rem; color: var(--color-primary); margin: 0 0 10px 0;">Sign In Required</h3>
        <p style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 25px;">Please log in to access your GreenBasket subscription settings, shipping addresses, order logs, and eco-footprint credentials.</p>
        <button class="btn btn-primary" id="restricted-login-btn" style="padding: 12px 30px; font-weight: 800; border-radius: 50px;">🔑 Access Account</button>
      </div>
    `;
  }

  const subtabs = [
    { id: 'overview', name: '📊 Overview', title: 'Account Overview' },
    { id: 'profile', name: '👤 Edit Profile', title: 'Profile Settings' },
    { id: 'subscription', name: '📦 Subscription Box', title: 'My Active Box' },
    { id: 'address', name: '🏠 Shipping Address', title: 'Shipping Details' },
    { id: 'orders', name: '📜 Order History', title: 'Order History & Logs' }
  ];

  const currentSubTabInfo = subtabs.find(s => s.id === accountSubTab) || subtabs[0];

  return `
    <div class="account-dashboard-wrapper scroll-reveal">
      <div class="account-banner-card">
        <div class="banner-cover" style="background-image: url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80');"></div>
        <div class="banner-profile-info">
          <div class="banner-avatar-wrap">
            <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" alt="Avatar" class="dashboard-avatar" />
          </div>
          <div class="banner-text-details">
            <div class="banner-user-name-row">
              <h2>${currentUser.name}</h2>
              <span class="user-tier-badge">🌱 Green Explorer</span>
            </div>
            <p>Member since March 2026 • ${currentUser.email}</p>
          </div>
        </div>
      </div>

      <div class="account-grid">
        <aside class="account-sidebar">
          <ul class="account-sidebar-menu">
            ${subtabs.map(tab => `
              <li>
                <button class="account-menu-item ${accountSubTab === tab.id ? 'active' : ''}" data-subtab="${tab.id}">
                  ${tab.name}
                </button>
              </li>
            `).join('')}
          </ul>
        </aside>

        <div class="account-content-pane">
          <h3 style="font-family: var(--font-headings); font-weight: 800; font-size: 1.4rem; color: var(--color-primary); margin: 0 0 20px 0; border-bottom: 1.5px solid var(--color-border); padding-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
            <span>${currentSubTabInfo.title}</span>
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-text-muted); background: var(--color-bg-cream); padding: 4px 10px; border-radius: 20px;">Eco Sourced</span>
          </h3>
          <div class="tab-pane-content">
            ${renderAccountSubTabContent()}
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- RENDER FUNCTION ---
function renderApp() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <!-- HEADER -->
    <header>
      <div class="container header-container">
        <button class="logo-link" data-tab="home" aria-label="Go to Home">
          <img src="/logo.png" alt="GreenBasket Organic" class="logo-img" />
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
          
          ${currentUser ? `
            <div class="user-profile-menu-container" style="position: relative;">
              <button class="profile-menu-btn" style="display: flex; align-items: center; gap: 8px; border: none; background: transparent; cursor: pointer; color: var(--color-primary); font-weight: 700;">
                <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" alt="Avatar" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-primary);" />
                <span class="profile-name-span" style="font-size: 0.9rem;">${currentUser.name.split(' ')[0]}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; transition: transform var(--transition-speed);"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              <div class="profile-dropdown" style="display: none; position: absolute; right: 0; top: 40px; background: #fff; border: 1px solid var(--color-border); border-radius: var(--border-radius-md); box-shadow: var(--shadow-md); z-index: 100; min-width: 180px; padding: 6px 0;">
                <button class="dropdown-item" data-tab="account" style="width: 100%; text-align: left; padding: 10px 16px; background: transparent; border: none; font-size: 0.88rem; font-weight: 600; color: var(--color-text-dark); cursor: pointer; transition: background var(--transition-speed); display: flex; align-items: center; gap: 8px;">
                  👤 My Dashboard
                </button>
                <button class="dropdown-item" id="logout-btn" style="width: 100%; text-align: left; padding: 10px 16px; background: transparent; border: none; font-size: 0.88rem; font-weight: 600; color: var(--color-accent-brown); cursor: pointer; transition: background var(--transition-speed); display: flex; align-items: center; gap: 8px; border-top: 1px solid var(--color-border);">
                  🚪 Log Out
                </button>
              </div>
            </div>
          ` : `
            <button class="btn btn-secondary" id="header-login-btn" style="border-radius: 50px; font-weight: 700; padding: 10px 20px; font-size: 0.88rem;">🔑 Log In</button>
          `}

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
        ${currentUser ? `
          <li><button class="nav-mobile-link ${currentTab === 'account' ? 'active' : ''}" data-tab="account">👤 My Account</button></li>
          <li><button class="nav-mobile-link" id="mobile-logout-btn" style="color: var(--color-accent-brown);">🚪 Log Out</button></li>
        ` : `
          <li><button class="nav-mobile-link" id="mobile-login-btn" style="color: var(--color-primary); font-weight: bold;">🔑 Log In / Sign Up</button></li>
        `}
      </ul>
    </header>

    <!-- MAIN CONTENT -->
    <main class="container">
      
      <!-- 1. HOME PAGE -->
      <section id="home-page" class="page-section ${currentTab === 'home' ? 'active' : ''}">
        <!-- SCROLL-DRIVEN HERO EXPANSION WITH FLOATING 3D PARTICLES -->
        <div class="scroll-expand-container">
          <div class="scroll-expand-sticky">
            <!-- Background Image -->
            <div class="scroll-expand-bg" style="background-image: url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80');"></div>
            <div class="scroll-expand-bg-overlay"></div>
            
            <!-- Floating 3D Organic Particles (Parallax) -->
            <div class="hero-floating-elements">
              <span class="floating-particle fp-1">🍎</span>
              <span class="floating-particle fp-2">🍃</span>
              <span class="floating-particle fp-3">🍓</span>
              <span class="floating-particle fp-4">🥕</span>
            </div>

            <!-- Split Title Text -->
            <div class="scroll-expand-title-container">
              <h1 class="scroll-expand-title scroll-expand-title-left">GREEN</h1>
              <h1 class="scroll-expand-title scroll-expand-title-right">BASKET</h1>
            </div>

            <!-- Centered Media Card -->
            <div class="scroll-expand-card">
              <canvas id="hero-canvas" class="scroll-expand-media"></canvas>
              <div class="scroll-expand-media-overlay"></div>
            </div>

            <!-- Content Overlay that fades/slides up at the end of expansion -->
            <div class="scroll-expand-content">
              <div class="hero-eyebrow-expand">Certified Organic &bull; Local Farm Delivery</div>
              <h2 class="hero-title-expand title-cinematic-expand">Fresh organic food delivered to your door</h2>
              <p class="hero-subtitle-expand">Shop certified organic groceries, seasonal farm products, and healthy weekly boxes selected for your lifestyle.</p>
              <div class="hero-ctas-expand">
                <button class="btn btn-primary btn-primary-expand" data-tab="shop">Shop Organic Products</button>
                <button class="btn btn-secondary btn-secondary-expand" data-tab="subscriptions">Build My Weekly Box</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Glassmorphic 3D Trust HUD Bar -->
        <div class="trust-hud-bar scroll-reveal">
          <div class="trust-hud-item" data-trust-popup="organic">
            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            Certified Organic
          </div>
          <div class="trust-hud-item" data-trust-popup="farmers">
            <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            Local Farm Partners
          </div>
          <div class="trust-hud-item" data-trust-popup="freshness">
            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Freshness Guarantee
          </div>
          <div class="trust-hud-item" data-trust-popup="payment">
            <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
            Secure Payment
          </div>
        </div>

        <!-- Dynamic popup elements for Trust HUD details -->
        <div id="trust-popup-organic" class="trust-hud-popup">
          <button class="trust-popup-close">&times;</button>
          <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">🛡️ 100% Certified Organic</h4>
          <p style="font-size: 0.82rem; margin: 0; color: var(--color-text-dark);">
            All products are legally audited and certified to ensure no chemical fertilizers, pesticide sprays, or GMOs touch our soils.
          </p>
        </div>
        <div id="trust-popup-farmers" class="trust-hud-popup">
          <button class="trust-popup-close">&times;</button>
          <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">🌾 Local Farm Partners</h4>
          <p style="font-size: 0.82rem; margin: 0; color: var(--color-text-dark);">
            We source directly from regional family orchards in fair-pay agreements, supporting sustainable soils and rural livelihoods.
          </p>
        </div>
        <div id="trust-popup-freshness" class="trust-hud-popup">
          <button class="trust-popup-close">&times;</button>
          <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">⏱️ Freshness Guarantee</h4>
          <p style="font-size: 0.82rem; margin: 0; color: var(--color-text-dark);">
            Hand-picked at dawn, packaged in cold-chains, and delivered to your door. Not satisfied? 100% refund/replacement in 24 hours.
          </p>
        </div>
        <div id="trust-popup-payment" class="trust-hud-popup">
          <button class="trust-popup-close">&times;</button>
          <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">💳 Fully Secure Checkout</h4>
          <p style="font-size: 0.82rem; margin: 0; color: var(--color-text-dark);">
            Enjoy peace of mind with our state-of-the-art encrypted gateways. We never save card details, protecting your data.
          </p>
        </div>

        <!-- VOLUMETRIC 3D FEATURED CATEGORIES -->
        <div class="section-header scroll-reveal">
          <h2>Featured Categories</h2>
          <p>Explore our premium categories of fresh, certified organic food products delivered right to your home.</p>
        </div>
        
        <div class="categories-grid-3d scroll-reveal">
          <div class="category-card-3d tilt-3d" data-category-filter="Fresh Produce">
            <span class="category-icon-3d">🥦</span>
            <h3>Fresh Produce</h3>
            <p>Organic fresh crops.</p>
          </div>
          <div class="category-card-3d tilt-3d" data-category-filter="Organic Pantry">
            <span class="category-icon-3d">🍯</span>
            <h3>Organic Pantry</h3>
            <p>Everyday baking & grains.</p>
          </div>
          <div class="category-card-3d tilt-3d" data-category-filter="Dairy Alternatives">
            <span class="category-icon-3d">🥛</span>
            <h3>Dairy Alternatives</h3>
            <p>Milk & yogurt options.</p>
          </div>
          <div class="category-card-3d tilt-3d" data-category-filter="Healthy Snacks">
            <span class="category-icon-3d">🥜</span>
            <h3>Healthy Snacks</h3>
            <p>Guilt-free nut bars.</p>
          </div>
          <div class="category-card-3d tilt-3d" data-category-filter="Meal Kits">
            <span class="category-icon-3d">🥗</span>
            <h3>Meal Kits</h3>
            <p>Simple recipe kits.</p>
          </div>
          <div class="category-card-3d tilt-3d" data-category-filter="Weekly Boxes">
            <span class="category-icon-3d">📦</span>
            <h3>Weekly Boxes</h3>
            <p>Pre-planned boxes.</p>
          </div>
        </div>

        <!-- INTERACTIVE 3D WEEKLY BOX LIVE BUILDER -->
        <div class="section-header scroll-reveal">
          <h2>Interactive 3D Weekly Box Builder</h2>
          <p>Configure your box, pick fresh produce, and watch them fall into your custom 3D organic crate in real-time!</p>
        </div>

        <div class="box-builder-section scroll-reveal">
          <div class="box-builder-grid">
            <!-- Left Side: Crate representation -->
            <div class="crate-perspective">
              <div class="crate-3d">
                <div class="crate-face crate-face-bottom">
                  <div class="crate-stamp">Certified Organic</div>
                </div>
                <div class="crate-face crate-face-back"></div>
                <div class="crate-face crate-face-left"></div>
                <div class="crate-face crate-face-right"></div>
                <!-- Dropped items will sit inside these bounds in 3D -->
                <div class="crate-items-holder" id="crate-items-holder">
                  <!-- Injected fruit emojis with drop animations -->
                </div>
                <div class="crate-face crate-face-front"></div>
              </div>
            </div>

            <!-- Right Side: Controls -->
            <div class="box-builder-selectors">
              <h3 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">Select Your Box Profile</h3>
              
              <!-- Crate size buttons -->
              <div class="config-form-group">
                <span class="config-label">Box Base Tier</span>
                <div class="config-options" style="grid-template-columns: repeat(2, 1fr);">
                  <button class="config-btn-select active" data-builder-tier="family">👪 Family Box ($49.99)</button>
                  <button class="config-btn-select" data-builder-tier="single">👤 Single Box ($29.99)</button>
                  <button class="config-btn-select" data-builder-tier="fitness">⚡ Fitness Box ($39.99)</button>
                  <button class="config-btn-select" data-builder-tier="student">🎓 Student Box ($19.99)</button>
                </div>
              </div>

              <!-- Crate items click add selector -->
              <div class="config-form-group">
                <span class="config-label">Tap to Pack Fresh Harvest (Max 5)</span>
                <div class="produce-selection-grid">
                  <button class="produce-selection-btn" data-add-fruit="🍎" data-fruit-id="1">
                    <span class="produce-btn-emoji">🍎</span>
                    <span class="produce-btn-name">Apple</span>
                  </button>
                  <button class="produce-selection-btn" data-add-fruit="🥕" data-fruit-id="7">
                    <span class="produce-btn-emoji">🥕</span>
                    <span class="produce-btn-name">Carrot</span>
                  </button>
                  <button class="produce-selection-btn" data-add-fruit="🍌" data-fruit-id="2">
                    <span class="produce-btn-emoji">🍌</span>
                    <span class="produce-btn-name">Banana</span>
                  </button>
                  <button class="produce-selection-btn" data-add-fruit="🥦" data-fruit-id="8">
                    <span class="produce-btn-emoji">🥦</span>
                    <span class="produce-btn-name">Broccoli</span>
                  </button>
                </div>
              </div>

              <!-- Pricing summary HUD -->
              <div class="builder-hud-row">
                <div>
                  <strong style="color: var(--color-primary); display:block; font-size:0.85rem;">ESTIMATED TOTAL:</strong>
                  <span style="font-size:0.75rem; color: var(--color-text-muted);">Standard weekly subscription rate</span>
                </div>
                <div class="builder-hud-price" id="builder-hud-price">$49.99</div>
              </div>

              <div style="text-align: center;">
                <button class="btn btn-primary" id="builder-add-cart-btn" style="width: 100%; border-radius:50px;">
                  Subscribe & Add Custom Box to Basket
                </button>
                <div id="builder-success-msg" style="margin-top: 10px;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3D FRESH HARVEST CAROUSEL -->
        <div class="carousel-3d-section scroll-reveal">
          <div class="section-header">
            <h2>Fresh Sourced Harvest of the Week</h2>
            <p>Slide through our weekly top-picks. Cards respond in volumetric 3D when hovered. Add directly to your basket!</p>
          </div>

          <div class="carousel-viewport-wrapper">
            <!-- Navigation controls -->
            <button class="carousel-nav-btn carousel-nav-prev" aria-label="Previous Products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button class="carousel-nav-btn carousel-nav-next" aria-label="Next Products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>

            <div class="carousel-viewport" id="harvest-carousel-viewport">
              <div class="carousel-track-3d">
                
                <!-- Product Card 1: Organic Apples -->
                <div class="carousel-card-3d blog-card-3d tilt-3d" data-prod-id="1">
                  <div class="card-3d-glow"></div>
                  <div class="card-3d-inner" style="padding: 16px;">
                    <div class="blog-card-image-wrapper" style="height: 160px; margin-bottom: 12px;">
                      <img class="blog-card-image" src="${getProxyImageUrl('https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80')}" alt="Organic Red Apples">
                      <span class="blog-card-tag" style="background: var(--color-primary); color: #fff;">Local Farms</span>
                    </div>
                    <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Organic Red Apples</h3>
                    <p style="font-size: 0.8rem; line-height: 1.4; color: var(--color-text-muted); margin-bottom: 12px; height: 44px; overflow: hidden;">
                      Crisp, sweet, and hand-picked from Sunroot orchards.
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                      <span style="font-weight: 800; color: var(--color-accent-brown);">$4.49 <span style="font-size: 0.75rem; font-weight:normal; color: var(--color-text-muted);">/ 1kg</span></span>
                      <button class="btn btn-primary carousel-buy-btn" data-buy-id="1" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 50px;">Add</button>
                    </div>
                  </div>
                </div>

                <!-- Product Card 2: Strawberries -->
                <div class="carousel-card-3d blog-card-3d tilt-3d" data-prod-id="3">
                  <div class="card-3d-glow"></div>
                  <div class="card-3d-inner" style="padding: 16px;">
                    <div class="blog-card-image-wrapper" style="height: 160px; margin-bottom: 12px;">
                      <img class="blog-card-image" src="${getProxyImageUrl('https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80')}" alt="Organic Strawberries">
                      <span class="blog-card-tag" style="background: var(--color-primary); color: #fff;">Seasonal</span>
                    </div>
                    <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Organic Strawberries</h3>
                    <p style="font-size: 0.8rem; line-height: 1.4; color: var(--color-text-muted); margin-bottom: 12px; height: 44px; overflow: hidden;">
                      Sweet, pesticide-free fresh strawberries.
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                      <span style="font-weight: 800; color: var(--color-accent-brown);">$6.99 <span style="font-size: 0.75rem; font-weight:normal; color: var(--color-text-muted);">/ 400g</span></span>
                      <button class="btn btn-primary carousel-buy-btn" data-buy-id="3" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 50px;">Add</button>
                    </div>
                  </div>
                </div>

                <!-- Product Card 3: Heirloom Tomatoes -->
                <div class="carousel-card-3d blog-card-3d tilt-3d" data-prod-id="4">
                  <div class="card-3d-glow"></div>
                  <div class="card-3d-inner" style="padding: 16px;">
                    <div class="blog-card-image-wrapper" style="height: 160px; margin-bottom: 12px;">
                      <img class="blog-card-image" src="${getProxyImageUrl('https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80')}" alt="Heirloom Tomatoes">
                      <span class="blog-card-tag" style="background: var(--color-primary); color: #fff;">Standard</span>
                    </div>
                    <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Heirloom Tomatoes</h3>
                    <p style="font-size: 0.8rem; line-height: 1.4; color: var(--color-text-muted); margin-bottom: 12px; height: 44px; overflow: hidden;">
                      Vine-ripened, colorful organic garden tomatoes.
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                      <span style="font-weight: 800; color: var(--color-accent-brown);">$5.99 <span style="font-size: 0.75rem; font-weight:normal; color: var(--color-text-muted);">/ 500g</span></span>
                      <button class="btn btn-primary carousel-buy-btn" data-buy-id="4" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 50px;">Add</button>
                    </div>
                  </div>
                </div>

                <!-- Product Card 4: Wildflower Honey -->
                <div class="carousel-card-3d blog-card-3d tilt-3d" data-prod-id="10">
                  <div class="card-3d-glow"></div>
                  <div class="card-3d-inner" style="padding: 16px;">
                    <div class="blog-card-image-wrapper" style="height: 160px; margin-bottom: 12px;">
                      <img class="blog-card-image" src="${getProxyImageUrl('https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80')}" alt="Raw Wildflower Honey">
                      <span class="blog-card-tag" style="background: var(--color-primary); color: #fff;">Premium</span>
                    </div>
                    <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Raw Wildflower Honey</h3>
                    <p style="font-size: 0.8rem; line-height: 1.4; color: var(--color-text-muted); margin-bottom: 12px; height: 44px; overflow: hidden;">
                      Unfiltered honey from organic bee sanctuaries.
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                      <span style="font-weight: 800; color: var(--color-accent-brown);">$8.99 <span style="font-size: 0.75rem; font-weight:normal; color: var(--color-text-muted);">/ 350g</span></span>
                      <button class="btn btn-primary carousel-buy-btn" data-buy-id="10" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 50px;">Add</button>
                    </div>
                  </div>
                </div>

                <!-- Product Card 5: Coconut Yogurt -->
                <div class="carousel-card-3d blog-card-3d tilt-3d" data-prod-id="19">
                  <div class="card-3d-glow"></div>
                  <div class="card-3d-inner" style="padding: 16px;">
                    <div class="blog-card-image-wrapper" style="height: 160px; margin-bottom: 12px;">
                      <img class="blog-card-image" src="${getProxyImageUrl('https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80')}" alt="Coconut Yogurt">
                      <span class="blog-card-tag" style="background: var(--color-primary); color: #fff;">Vegan</span>
                    </div>
                    <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Coconut Yogurt</h3>
                    <p style="font-size: 0.8rem; line-height: 1.4; color: var(--color-text-muted); margin-bottom: 12px; height: 44px; overflow: hidden;">
                      Rich probiotic yogurt fermented from organic coconut.
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                      <span style="font-weight: 800; color: var(--color-accent-brown);">$5.49 <span style="font-size: 0.75rem; font-weight:normal; color: var(--color-text-muted);">/ 450g</span></span>
                      <button class="btn btn-primary carousel-buy-btn" data-buy-id="19" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 50px;">Add</button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <!-- HOLOGRAPHIC HUD AI TERMINAL -->
        <div class="ai-feature-block ai-hud-terminal scroll-reveal">
          <div class="ai-terminal-scanline"></div>
          
          <div class="ai-feature-content">
            <span class="ai-badge" style="background: var(--color-primary);">Holographic AI Console</span>
            <h3>Need help choosing your weekly basket?</h3>
            <p>Our smart meal assistant suggests products and recipes based on your diet, budget, and weekly needs. Eat clean without the stress.</p>
            
            <div class="chat-messages-container" id="chatbot-terminal-messages">
              <div class="chat-bubble-ai">Hello! I am your organic food planning assistant. How can I help you choose healthy food choices today?</div>
            </div>
            
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
              <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-terminal-q="delivery">Delivery Areas?</button>
              <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-terminal-q="organic">Are products organic?</button>
              <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px;" data-terminal-q="fresh">Freshness guarantee?</button>
            </div>

            <button class="btn btn-primary" data-tab="planner">Launch Full AI Planner</button>
          </div>

          <div style="text-align: center; position: relative;">
            <div style="font-size: 110px; filter: drop-shadow(0 0 20px rgba(170, 204, 145, 0.4)); animation: float-slow 4s infinite ease-in-out;">🤖</div>
            <div class="typing-indicator" id="terminal-typing-indicator" style="margin-top: 15px; justify-content: center; width: fit-content; margin-left: auto; margin-right: auto;">
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
            </div>
          </div>
        </div>

        <!-- ISOMETRIC ROUTE SOURCING FLOW -->
        <div class="sourcing-block scroll-reveal" style="grid-template-columns: 1fr; padding: var(--spacing-xl);">
          <div class="section-header" style="margin-bottom: var(--spacing-md);">
            <h2>Transparent Farm-To-Table Journey</h2>
            <p>Trace the carbon-neutral milestone path of our certified organic food items, keeping transit transparent.</p>
          </div>

          <div class="route-sourcing-flow">
            <div class="route-connector-line">
              <div class="route-connector-line-fill" id="route-line-fill"></div>
            </div>

            <!-- Milestone 1 -->
            <div class="route-milestone-node completed" data-route-step="1">
              <div class="route-node-circle">🚜</div>
              <span class="route-node-title">Harvesting</span>
              <span class="route-node-subtitle">Dawn picking from local farms</span>
            </div>

            <!-- Milestone 2 -->
            <div class="route-milestone-node" data-route-step="2">
              <div class="route-node-circle">🛡️</div>
              <span class="route-node-title">Audit Check</span>
              <span class="route-node-subtitle">Pesticide & soil tests</span>
            </div>

            <!-- Milestone 3 -->
            <div class="route-milestone-node" data-route-step="3">
              <div class="route-node-circle">❄️</div>
              <span class="route-node-title">Thermal Packing</span>
              <span class="route-node-subtitle">Eco wraps & cold-chain</span>
            </div>

            <!-- Milestone 4 -->
            <div class="route-milestone-node" data-route-step="4">
              <div class="route-node-circle">🏡</div>
              <span class="route-node-title">Door Delivery</span>
              <span class="route-node-subtitle">Carbon-neutral transit loops</span>
            </div>
          </div>

          <!-- Journey HUD Details -->
          <div class="route-journey-hud active" id="journey-hud-1">
            <h4 style="color: var(--color-primary); margin-bottom: 6px;">🚜 Milestone 1: Organic Farm Harvesting</h4>
            <p style="font-size: 0.88rem; color: var(--color-text-dark); margin: 0;">
              Groceries are harvested at dawn by regional family partners like Green Valley Farm or Sunroot Orchards. Pickers carefully select seasonal fruits and greens at peak maturity to guarantee raw nutrient levels.
            </p>
          </div>
          <div class="route-journey-hud" id="journey-hud-2">
            <h4 style="color: var(--color-primary); margin-bottom: 6px;">🛡️ Milestone 2: Sourcing Quality & Organic Auditing</h4>
            <p style="font-size: 0.88rem; color: var(--color-text-dark); margin: 0;">
              Before transport, field crops undergo strict biological scans to confirm pesticide absence. Soils must meet our 9.7+ health index rating, keeping the growing environment clean and chemicals out of your meals.
            </p>
          </div>
          <div class="route-journey-hud" id="journey-hud-3">
            <h4 style="color: var(--color-primary); margin-bottom: 6px;">❄️ Milestone 3: Cold-Chain Packing & Eco-Wraps</h4>
            <p style="font-size: 0.88rem; color: var(--color-text-dark); margin: 0;">
              Produce is packed in 100% biodegradable bamboo crates or cellulose nets. Our local cooling warehouses operate under strict temperature control parameters to protect vitamins and seal in flavor naturally.
            </p>
          </div>
          <div class="route-journey-hud" id="journey-hud-4">
            <h4 style="color: var(--color-primary); margin-bottom: 6px;">🏡 Milestone 4: Carbon-Neutral Last Mile Delivery</h4>
            <p style="font-size: 0.88rem; color: var(--color-text-dark); margin: 0;">
              Delivery drivers pack baskets on optimized travel loops to minimize emission levels. Hand back previous glass jars or cooling crates at your doorstep to keep our zero-waste container loop flowing.
            </p>
          </div>
        </div>

        <!-- SOIL TELEMETRY COUNTER HUD -->
        <div class="farmers-stats-grid scroll-reveal" style="margin-bottom: var(--spacing-huge);">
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
            <div class="promise-icon-3d" style="font-size: 2rem; margin-bottom: 4px;">🌱</div>
            <h3 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 2px;">17+ Years</h3>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0;">Pesticide-Free Average</p>
          </div>
        </div>

        <!-- CINEMATIC 3D TESTIMONIAL DECK -->
        <div class="scroll-reveal" style="margin-bottom: var(--spacing-xxl);">
          <div class="section-header">
            <h2>Trusted by Healthy Households</h2>
            <p>Hear what our organic community says about GreenBasket’s smart planning and transparent sourcing.</p>
          </div>

          <div class="testimonial-deck-grid">
            <!-- Review 1 -->
            <div class="testimonial-card-3d tilt-3d">
              <div class="testimonial-user-badge">
                <img class="testimonial-avatar" src="${getProxyImageUrl('/hamzah_bashar.jpg')}" alt="Hamzah BASHAR">
                <div class="testimonial-name-role">
                  <span class="testimonial-name">Hamzah BASHAR</span>
                  <span class="testimonial-role">Mother of 2, Organic Consumer</span>
                </div>
              </div>
              <div class="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p class="testimonial-quote">
                "Getting clean produce for my family was a challenge until GreenBasket. The Weekly Box builder makes picking items fun, and knowing exactly where the vegetables are sourced gives me complete confidence!"
              </p>
            </div>

            <!-- Review 2 -->
            <div class="testimonial-card-3d tilt-3d">
              <div class="testimonial-user-badge">
                <img class="testimonial-avatar" src="${getProxyImageUrl('/khalid_khayr.jpg')}" alt="khalid khayr">
                <div class="testimonial-name-role">
                  <span class="testimonial-name">khalid khayr</span>
                  <span class="testimonial-role">Fitness Enthusiast</span>
                </div>
              </div>
              <div class="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p class="testimonial-quote">
                "I order the Fitness Protein Box weekly. Slicing sweet organic fruits and spinach for smoothies has boosted my training recovery. The carbon-neutral delivery crate pick-up cycle is brilliant."
              </p>
            </div>

            <!-- Review 3 -->
            <div class="testimonial-card-3d tilt-3d">
              <div class="testimonial-user-badge">
                <img class="testimonial-avatar" src="${getProxyImageUrl('/hamzah_bashar.jpg')}" alt="Hamzah BASHAR">
                <div class="testimonial-name-role">
                  <span class="testimonial-name">Hamzah BASHAR</span>
                  <span class="testimonial-role">Nutritionist</span>
                </div>
              </div>
              <div class="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p class="testimonial-quote">
                "As an advisor, I recommend certified organic diets. GreenBasket's transparency registry is outstanding. Sourcing details, soil indexes, and water audit statuses are clearly displayed in public records."
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. SHOP PAGE -->
      <section id="shop-page" class="page-section ${currentTab === 'shop' ? 'active' : ''}">
        <!-- Cinematic top slider/hero showcase -->
        <div class="shop-page-hero-slider">
          <div class="shop-slider-content">
            <span class="shop-slider-badge">Peak Harvest Highlights</span>
            <h2 class="shop-slider-title">Nature's Finest Sourced Sustainably</h2>
            <p class="shop-slider-desc">Certified organic groceries pulled fresh from trusted soil partners. Direct farmer mileage telemetry, rain aquifer hydration, and zero-pesticide soil metrics.</p>
            <div class="shop-slider-actions">
              <button class="btn btn-primary btn-tactile-3d btn-tactile-primary" id="btn-shop-featured-add" data-add-id="3">Quick Add Highlight</button>
              <button class="btn btn-secondary btn-tactile-3d btn-tactile-secondary" id="btn-shop-featured-info" data-info-id="3">Explore Sourcing</button>
            </div>
          </div>
          <div class="shop-slider-showcase">
            <div class="showcase-floating-card">
              <div class="showcase-img-wrap">
                <img src="${getProxyImageUrl('https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80')}" alt="Organic Strawberries">
              </div>
              <h3 class="showcase-title">Organic Strawberries</h3>
              <p class="showcase-price">$6.99 <span style="font-size:0.75rem; color:rgba(255,255,255,0.7); font-weight:normal;">/ 400g</span></p>
            </div>
          </div>
        </div>

        <div class="section-header" style="margin-bottom: var(--spacing-xl);">
          <h2 style="font-size:2.6rem; color:var(--color-primary); font-family:var(--font-headings); font-weight:900;">Shop Premium Organic Sourcing</h2>
          <p style="color:var(--color-text-muted); font-size:1.1rem; font-weight:500;">Filter by your dietary preferences, origin, or custom farming metrics.</p>
        </div>

        <div class="shop-container">
          <aside class="shop-filters-sidebar">
            <div class="search-bar-container">
              <label for="shop-search" class="filter-title">🔍 Search Catalog</label>
              <input type="text" id="shop-search" class="search-input" placeholder="Search delicious food...">
            </div>

            <!-- Category -->
            <div class="filter-group">
              <h4 class="filter-title">🍎 Sourcing Category</h4>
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
              <h4 class="filter-title">🥗 Diet Preference</h4>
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
              <h4 class="filter-title">🌍 Sourcing Origin</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-origin" value="all" checked> Any Origin</label>
                <label class="filter-label"><input type="radio" name="filter-origin" value="local farms"> Local Farms</label>
                <label class="filter-label"><input type="radio" name="filter-origin" value="imported organic"> Imported Organic</label>
              </div>
            </div>

            <!-- Price -->
            <div class="filter-group">
              <h4 class="filter-title">🏷️ Sourcing Tier</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-price" value="all" checked> All Tiers</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="budget"> Budget Friendly</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="standard"> Standard Sourced</label>
                <label class="filter-label"><input type="radio" name="filter-price" value="premium"> Premium Choice</label>
              </div>
            </div>

            <!-- Availability -->
            <div class="filter-group">
              <h4 class="filter-title">📦 Sourcing Status</h4>
              <div class="filter-options">
                <label class="filter-label"><input type="radio" name="filter-availability" value="all" checked> Any Status</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="in stock"> Dawn In-Stock</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="seasonal"> Peak Seasonal</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="limited harvest"> Limited Harvest</label>
                <label class="filter-label"><input type="radio" name="filter-availability" value="subscription eligible"> Weekly Box Choice</label>
              </div>
            </div>
          </aside>

          <!-- Product Grid Area -->
          <div class="products-grid-container">
            <!-- Sourcing active pills indicators -->
            <div id="shop-active-filters-pills" style="margin-bottom:var(--spacing-md); display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <!-- Managed via JS -->
            </div>
            <div class="products-grid" id="shop-products-grid">
              <!-- Rendered via JS -->
            </div>
          </div>
        </div>
      </section>

      <!-- 3. SUBSCRIPTION BOXES PAGE -->
      <section id="subscriptions-page" class="page-section ${currentTab === 'subscriptions' ? 'active' : ''}">
        ${!activeSubscription ? `
          <!-- DEFAULT BUILDER VIEW (State A) -->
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

          <!-- Configurator Split Area -->
          <div class="sub-config-split" id="box-configurator">
            <!-- Left Side: Configurator -->
            <div class="sub-configurator">
              <h3 style="text-align: center; margin-bottom: var(--spacing-lg); font-family: var(--font-headings); font-weight: 800; color: var(--color-primary);">Configure Delivery Plan</h3>
              
              <div class="config-form-group">
                <span class="config-label">Selected Box Plan</span>
                <div class="config-options" id="config-tier-options">
                  <button class="config-btn-select ${subscriptionConfig.tier === 'student' ? 'active' : ''}" data-tier="student">Student Box</button>
                  <button class="config-btn-select ${subscriptionConfig.tier === 'single' ? 'active' : ''}" data-tier="single">Single Box</button>
                  <button class="config-btn-select ${subscriptionConfig.tier === 'family' ? 'active' : ''}" data-tier="family">Family Box</button>
                  <button class="config-btn-select ${subscriptionConfig.tier === 'fitness' ? 'active' : ''}" data-tier="fitness">Fitness Box</button>
                </div>
              </div>

              <div class="config-form-group">
                <span class="config-label">Box Size</span>
                <div class="config-options" id="config-size-options">
                  <button class="config-btn-select ${subscriptionConfig.size === 'Small' ? 'active' : ''}" data-size="Small">Small (Single)</button>
                  <button class="config-btn-select ${subscriptionConfig.size === 'Medium' ? 'active' : ''}" data-size="Medium">Medium (Regular)</button>
                  <button class="config-btn-select ${subscriptionConfig.size === 'Large' ? 'active' : ''}" data-size="Large">Large (Family)</button>
                </div>
              </div>

              <div class="config-form-group">
                <span class="config-label">Delivery Frequency</span>
                <div class="config-options" id="config-freq-options">
                  <button class="config-btn-select ${subscriptionConfig.frequency === 'weekly' ? 'active' : ''}" data-freq="weekly">Weekly</button>
                  <button class="config-btn-select ${subscriptionConfig.frequency === 'biweekly' ? 'active' : ''}" data-freq="biweekly">Every 2 Weeks</button>
                  <button class="config-btn-select ${subscriptionConfig.frequency === 'monthly' ? 'active' : ''}" data-freq="monthly">Monthly</button>
                </div>
              </div>

              <div class="config-form-group">
                <span class="config-label">Dietary Preference</span>
                <div class="config-options" id="config-diet-options">
                  <button class="config-btn-select ${subscriptionConfig.diet === 'vegan' ? 'active' : ''}" data-diet="vegan">Vegan</button>
                  <button class="config-btn-select ${subscriptionConfig.diet === 'vegetarian' ? 'active' : ''}" data-diet="vegetarian">Vegetarian</button>
                  <button class="config-btn-select ${subscriptionConfig.diet === 'gluten-free' ? 'active' : ''}" data-diet="gluten-free">Gluten-Free</button>
                  <button class="config-btn-select ${subscriptionConfig.diet === 'high-protein' ? 'active' : ''}" data-diet="high-protein">High Protein</button>
                </div>
              </div>

              <div class="config-form-group">
                <label class="config-label" for="config-delivery-day">Delivery Day Choice</label>
                <select id="config-delivery-day" class="config-select-native">
                  <option value="Monday" ${subscriptionConfig.day === 'Monday' ? 'selected' : ''}>Monday Morning</option>
                  <option value="Wednesday" ${subscriptionConfig.day === 'Wednesday' ? 'selected' : ''}>Wednesday Afternoon</option>
                  <option value="Friday" ${subscriptionConfig.day === 'Friday' ? 'selected' : ''}>Friday Afternoon</option>
                  <option value="Saturday" ${subscriptionConfig.day === 'Saturday' ? 'selected' : ''}>Saturday Morning</option>
                </select>
              </div>

              <!-- Interactive Summary Generated -->
              <div style="background-color: var(--color-primary-light); border: 1.5px dashed var(--color-primary); border-radius: var(--border-radius-md); padding: var(--spacing-md); margin-bottom: var(--spacing-lg); font-size: 0.9rem; line-height: 1.5;" id="configurator-summary">
                <strong>Custom Plan Summary:</strong> Selected <strong>${subscriptionConfig.tier.toUpperCase()} Box</strong> (${subscriptionConfig.size} Size), delivered <strong>${subscriptionConfig.frequency}</strong> on <strong>${subscriptionConfig.day}s</strong>. Preferred Diet: <strong>${subscriptionConfig.diet}</strong>.
              </div>

              <div style="text-align: center;">
                <button class="btn neon-glow-btn" id="build-box-cta" style="width: 100%; border-radius: 50px; font-weight: 800; text-transform: uppercase;">Build My Weekly Box</button>
                <div id="sub-success-message" style="margin-top: 10px;"></div>
              </div>
            </div>

            <!-- Right Side: 3D Holographic Box Workspace -->
            <div class="visualizer-card-3d">
              <div class="visualizer-background-glow"></div>
              
              <div style="text-align: center; position: relative; z-index: 2;">
                <h3 class="visualizer-title" id="visualizer-headline">Holographic Box Visualizer</h3>
                <p style="color: var(--color-secondary); font-size: 0.78rem; text-transform: uppercase; font-weight: 700; letter-spacing: 0.08em; margin: 0;" id="visualizer-subtitle">Real-time Sourcing Simulation</p>
              </div>

              <!-- 3D Glass Box Wrapper -->
              <div class="glass-box-perspective">
                <div class="glass-box-container" id="3d-glass-box-container">
                  <!-- Generated dynamically in render3DBoxVisualizer() -->
                  <div class="glass-box-face front"></div>
                  <div class="glass-box-face back"></div>
                  <div class="glass-box-face left"></div>
                  <div class="glass-box-face right"></div>
                  <div class="glass-box-face top"></div>
                  <div class="glass-box-face bottom"></div>
                </div>
              </div>

              <!-- Custom items whitelisting checklist HUD -->
              <div class="whitelist-hud-wrap">
                <div class="whitelist-hud-title">
                  <span>Tailor Box Harvest</span>
                  <span style="font-size: 0.65rem; color: var(--color-secondary);">Click to toggle items</span>
                </div>
                <div class="whitelist-items-grid" id="whitelist-chips-grid">
                  <!-- Rendered dynamically -->
                </div>
              </div>

              <!-- HUD Sourcing Metrics -->
              <div class="visualizer-metrics">
                <div class="metric-hud-ring-card">
                  <svg class="eco-ring-svg" viewBox="0 0 36 36">
                    <path class="eco-ring-circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path class="eco-ring-circle-val" id="eco-impact-circle" stroke-dasharray="88, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div>
                    <span style="display: block; font-size: 0.95rem; font-weight: 900; color: #fff; line-height: 1.1;" id="eco-score-lbl">88%</span>
                    <span style="display: block; font-size: 0.58rem; text-transform: uppercase; color: var(--color-secondary); font-weight: 700; letter-spacing: 0.05em;">Eco-Impact Offset</span>
                  </div>
                </div>

                <div class="telemetry-gauge-card">
                  <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: 0.55rem; font-weight: 800; text-transform: uppercase; color: var(--color-secondary); letter-spacing: 0.05em;">Soil Biodiversity</span>
                    <span style="font-size: 0.85rem; font-weight: 900; color: #fff;" id="telemetry-soil-lbl">9.4/10</span>
                  </div>
                  <div class="telemetry-gauge-fill">
                    <div class="telemetry-gauge-fill-inner" id="telemetry-soil-gauge" style="width: 94%;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <!-- ACTIVE SUBSCRIBER VIEW (State B) -->
          <div class="dashboard-title-area">
            <div>
              <h2 style="margin: 0; font-family: var(--font-headings); font-weight: 800; color: var(--color-primary);">My Organic Subscription Hub</h2>
              <p style="margin: 0; font-size: 0.9rem; color: var(--color-text-muted);">Manage your direct delivery, schedule exclusions, and view local grower sourcing telemetry.</p>
            </div>
            <div style="display: flex; align-items: center; gap: var(--spacing-md);">
              <span style="font-size: 0.85rem; font-weight: 700; color: var(--color-primary);">Status:</span>
              <button class="btn" id="sub-status-toggle" style="padding: 8px 20px; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; border-radius: 20px; background: ${activeSubscription.status === 'active' ? 'var(--color-primary)' : '#DDAA55'}; color: #fff; box-shadow: var(--shadow-sm);">
                ${activeSubscription.status === 'active' ? '● Active' : '● Paused'}
              </button>
            </div>
          </div>

          <div class="dashboard-active-grid">
            <!-- Left Side Dashboard: Control & Telemetry Panel -->
            <div class="dashboard-card ${activeSubscription.status === 'paused' ? 'paused-overlay' : ''}">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--spacing-md);">
                <div>
                  <h3 style="font-size: 1.45rem; font-family: var(--font-headings); font-weight: 800; color: var(--color-primary); margin: 0;">
                    ${activeSubscription.tier.toUpperCase()} BOX PLAN
                  </h3>
                  <p style="font-size: 0.85rem; color: var(--color-text-muted); margin: 2px 0 0 0;">
                    ${activeSubscription.size} size (${activeSubscription.diet.toUpperCase()} diet) delivered ${activeSubscription.frequency}
                  </p>
                </div>
                <div style="text-align: right;">
                  <span style="display: block; font-family: var(--font-headings); font-size: 1.8rem; font-weight: 800; color: var(--color-primary); line-height: 1;">
                    $${activeSubscription.price}
                  </span>
                  <span style="font-size: 0.75rem; color: var(--color-text-muted);">per delivery</span>
                </div>
              </div>

              <!-- Animated countdown to next delivery -->
              <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--color-primary); font-weight: 800; letter-spacing: 0.05em; margin-bottom: 6px;">Next Box Dispatch Countdown</h4>
              <div class="countdown-container">
                <div class="countdown-unit">
                  <div class="countdown-val" id="countdown-days">03</div>
                  <div class="countdown-lbl">Days</div>
                </div>
                <div class="countdown-unit">
                  <div class="countdown-val" id="countdown-hours">14</div>
                  <div class="countdown-lbl">Hrs</div>
                </div>
                <div class="countdown-unit">
                  <div class="countdown-val" id="countdown-mins">42</div>
                  <div class="countdown-lbl">Mins</div>
                </div>
                <div class="countdown-unit">
                  <div class="countdown-val" id="countdown-secs">08</div>
                  <div class="countdown-lbl">Secs</div>
                </div>
              </div>

              <!-- Sourcing and Eco-Telemetry Statistics -->
              <div style="margin-top: var(--spacing-lg);">
                <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--color-primary); font-weight: 800; letter-spacing: 0.05em; margin-bottom: var(--spacing-sm);">Sourcing & Eco Telemetry</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
                  <div style="background: var(--color-bg-cream); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: 12px; display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 1.8rem; background: #fff; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-sm);">🌱</div>
                    <div>
                      <span style="display: block; font-weight: 800; color: var(--color-primary); font-size: 1rem; line-height: 1.1;">98.2%</span>
                      <span style="display: block; font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 700;">Organic Purity</span>
                    </div>
                  </div>
                  <div style="background: var(--color-bg-cream); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: 12px; display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 1.8rem; background: #fff; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-sm);">🚲</div>
                    <div>
                      <span style="display: block; font-weight: 800; color: var(--color-primary); font-size: 1rem; line-height: 1.1;">12.4 mi</span>
                      <span style="display: block; font-size: 0.65rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 700;">Avg. Transit Radius</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Sourced Farmers Carousel slider -->
              <div class="sourced-farmers-slider">
                <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--color-primary); font-weight: 800; letter-spacing: 0.05em; margin-bottom: 2px;">This Week's Sourced Farmers</h4>
                <p style="font-size: 0.72rem; color: var(--color-text-muted); margin-bottom: 8px;">Your ingredients are direct-sourced from certified local farm families.</p>
                <div class="sourced-farmers-track" id="sourced-farmers-slider-track">
                  <!-- Generated dynamically in renderSourcedFarmers() -->
                </div>
              </div>

              <!-- Action buttons -->
              <div style="display: flex; gap: var(--spacing-sm); margin-top: var(--spacing-lg); padding-top: var(--spacing-md); border-top: 1.5px solid rgba(170, 204, 145, 0.2);">
                <button class="btn btn-secondary" id="sub-edit-btn" style="flex: 1; border-radius: 50px; font-weight: 800; text-transform: uppercase; font-size: 0.8rem; padding: 10px;">Edit Plan</button>
                <button class="btn btn-accent" id="sub-cancel-btn" style="border-radius: 50px; font-weight: 800; text-transform: uppercase; font-size: 0.8rem; padding: 10px; background: var(--color-accent-brown); color: #fff;">Cancel Subscription</button>
              </div>
            </div>

            <!-- Right Side Dashboard: Customize upcoming box item selections -->
            <div class="dashboard-card">
              <h3 class="upcoming-checklist-title">Tailor Next Delivery Contents</h3>
              <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: var(--spacing-md);">
                Our growers selected these peak-harvest items for your <strong>${activeSubscription.diet}</strong> plan. Exclude products you don't need or prioritize your favorites!
              </p>

              <div class="upcoming-items-list" id="upcoming-checklist-grid">
                <!-- Rendered dynamically in renderUpcomingChecklist() -->
              </div>

              <div style="background-color: var(--color-primary-light); border-radius: var(--border-radius-md); padding: var(--spacing-md); border: 1px solid rgba(170, 204, 145, 0.3); display: flex; align-items: center; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
                <div style="font-size: 2rem;">🛡️</div>
                <div style="font-size: 0.78rem; color: var(--color-primary); font-weight: 600; line-height: 1.45;">
                  <strong>GreenBasket Guarantee:</strong> If an item is excluded, we automatically compensate with extra weights of your prioritized basic products.
                </div>
              </div>
            </div>
          </div>
        `}
      </section>

      <!-- 4. AI MEAL PLANNER PAGE -->
      <section id="planner-page" class="page-section ${currentTab === 'planner' ? 'active' : ''}">
        <div class="planner-hero">
          <div class="planner-hero-overlay"></div>
          <div style="position: relative; z-index: 2;">
            <h2 style="color: #ffffff; margin-bottom: 8px; text-shadow: 0 4px 12px rgba(1, 45, 26, 0.4); font-size: 2.4rem;">AI Cinematic Meal Planner & Optimizer</h2>
            <p style="color: var(--color-secondary); max-width: 750px; margin: 0 auto; text-shadow: 0 2px 6px rgba(1, 45, 26, 0.3); font-size: 1rem; line-height: 1.5;">
              Experience next-generation organic food planning. Setup your dietary quiz profile, launch our holographic sourcing optimizer, and compile your personalized carbon-neutral weekly calendar.
            </p>
          </div>
        </div>

        <div class="planner-container">
          <!-- Main 3D Panel Layout -->
          <div class="planner-layout-3d">
            
            <!-- Left Side Panel: Inputs (Step Wizard or Quick Setup Form) -->
            <div class="glass-panel-3d" id="planner-config-sidebar">
              <!-- Mode Switcher -->
              <div class="setup-mode-toggle">
                <button class="setup-mode-btn ${plannerIsQuizMode ? 'active' : ''}" id="mode-quiz-btn">Interactive Quiz</button>
                <button class="setup-mode-btn ${!plannerIsQuizMode ? 'active' : ''}" id="mode-quick-btn">Quick Setup</button>
              </div>

              <!-- Setup Views -->
              <div id="planner-setup-view">
                <!-- Rendered dynamically by renderPlannerUI() -->
              </div>
            </div>

            <!-- Right Side Panel: Output (Empty, Scanner, or Results Grid) -->
            <div id="planner-output-display" style="width: 100%;">
              <!-- Rendered dynamically by renderPlannerUI() -->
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
          
          <!-- Glassmorphic HUD Dashboard Header -->
          <div class="booking-hud-header">
            <div class="booking-hud-title">
              <h2><span>📅</span> Visit Booking & Calendar</h2>
              <p>Experience local organic farming in action. Customize your agro-tour itinerary or explore crop growth telemetry logs.</p>
            </div>
            <div class="booking-hud-stats">
              <div class="booking-hud-stat-pill">
                <span>🎫</span> <strong id="hud-active-bookings-count">${activeBookings.length}</strong> Active Bookings
              </div>
              <div class="booking-hud-stat-pill">
                <span>🌞</span> Season: <span style="color: var(--color-secondary); font-weight: 800; text-transform: uppercase;">${sowingSeason}</span>
              </div>
            </div>
          </div>

          <!-- Dual Column Immersive Workspace -->
          <div class="booking-workspace-3d">
            <!-- Left Side: Interactive Step Scheduler Glass Card -->
            <div class="booking-glass-card-3d" id="booking-scheduler-card">
              <!-- Rendered dynamically by initFarmBookingForm() -->
            </div>

            <!-- Right Side: Rotating ticket generator or Active bookings list -->
            <div class="booking-glass-card-3d" style="display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; background: transparent; border: none; padding: 0;" id="booking-status-card">
              <!-- Rendered dynamically by renderBookingStatusPanel() -->
            </div>
          </div>

          <!-- Sowing & Harvest Timeline Widget -->
          <div class="farm-standards" style="grid-template-columns: 1fr; margin-top: var(--spacing-xxl);">
            <div class="standard-card" style="padding: var(--spacing-xl); background: rgba(255, 255, 255, 0.55); border: 1px solid rgba(167, 200, 160, 0.25); backdrop-filter: blur(20px);">
              <div style="text-align: center; margin-bottom: var(--spacing-lg);">
                <h3 style="color: var(--color-primary); margin-bottom: 4px; font-family: var(--font-headings); font-weight: 800; font-size: 1.6rem;">🌾 Organic Sowing & Harvest Calendar</h3>
                <p style="font-size: 0.88rem; color: var(--color-text-muted);">
                  Click on any seasonal sowing cycle to visualize cooperative farm crop growth speeds, water audit budgets, and eco-soil ratings.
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

              <!-- Immersive Circular Gauge & Details layout -->
              <div class="circular-growth-workspace" id="sowing-timeline-area">
                <!-- Injected via JavaScript dynamically -->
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
          <p>Welcome to the GreenBasket Organic Operations Center. Connect with our agricultural experts, book callback sessions, print operational tickets, or chat with our live holographic support agent.</p>
        </div>

        <div class="contact-operations-center">
          
          <!-- 1. Operational Status Bar -->
          <div class="operational-status-bar scroll-reveal" data-delay="1">
            <div class="status-indicator-wrapper">
              <div class="status-live-badge">
                <span class="status-orb"></span>
                Support Center: Online
              </div>
              <p class="status-subtext">Avg Response Time: <strong style="color: #fff;">1m 45s</strong> | Active Agents: <strong style="color: #fff;">3</strong></p>
            </div>

            <div class="ops-staff-deck">
              <!-- Staff 1 -->
              <div class="staff-card-ops">
                <div class="staff-avatar-wrapper">
                  <img src="/hamzah_bashar.jpg" alt="Hamzah BASHAR" class="staff-avatar-ops">
                  <span class="staff-status-dot"></span>
                </div>
                <div class="staff-details-ops">
                  <span class="staff-name-ops">Hamzah BASHAR</span>
                  <span class="staff-role-ops">Dietitian Expert</span>
                </div>
              </div>

              <!-- Staff 2 -->
              <div class="staff-card-ops">
                <div class="staff-avatar-wrapper">
                  <img src="/khalid_khayr.jpg" alt="khalid khayr" class="staff-avatar-ops">
                  <span class="staff-status-dot"></span>
                </div>
                <div class="staff-details-ops">
                  <span class="staff-name-ops">khalid khayr</span>
                  <span class="staff-role-ops">Farm Sourcing</span>
                </div>
              </div>

              <!-- Staff 3 -->
              <div class="staff-card-ops">
                <div class="staff-avatar-wrapper">
                  <img src="/hamzah_bashar.jpg" alt="Hamzah BASHAR" class="staff-avatar-ops">
                  <span class="staff-status-dot"></span>
                </div>
                <div class="staff-details-ops">
                  <span class="staff-name-ops">Hamzah BASHAR</span>
                  <span class="staff-role-ops">Soil Scientist</span>
                </div>
              </div>
            </div>

            <div class="system-health-hud">
              <div class="hud-item">
                <span>Fleet Schedulers:</span>
                <span class="hud-val hud-pulse-green">● Healthy</span>
              </div>
              <div class="hud-item">
                <span>Freshness API:</span>
                <span class="hud-val" style="color: #55efc4;">99.8% Online</span>
              </div>
              <div class="hud-item">
                <span>Audit Registry:</span>
                <span class="hud-val">USDA Audited</span>
              </div>
            </div>
          </div>

          <!-- 2. Operations Grid Cinematic -->
          <div class="ops-grid-cinematic">
            
            <!-- Left Console: Interactive Forms with 3D Parallax Tilt -->
            <div class="cinematic-3d-console scroll-reveal" data-delay="2" id="contact-form-3d-wrapper">
              <div class="console-card-glass">
                <div class="console-header-block">
                  <h3>
                    <span style="font-size: 20px;">🛡️</span> Communications Terminal
                  </h3>
                  <p style="font-size: 0.78rem; color: var(--color-sage); margin: 0;">Submit requests or generate queue tickets for rapid offline compensation assistance.</p>
                </div>

                <!-- Dual-Tab Toggles -->
                <div class="console-tab-header">
                  <button class="console-tab-btn active" id="tab-btn-message" data-ops-tab="message">Send Message</button>
                  <button class="console-tab-btn" id="tab-btn-callback" data-ops-tab="callback">Callback & Support Ticket</button>
                </div>

                <!-- Pane 1: Send Message Form -->
                <div class="console-pane active" id="pane-message">
                  <form id="contact-form" style="display: flex; flex-direction: column; gap: 12px;">
                    <div class="ops-form-group">
                      <label class="ops-label-cinematic" for="contact-name">Your Full Name</label>
                      <input type="text" id="contact-name" class="ops-input-cinematic" required placeholder="e.g. John Doe">
                    </div>
                    <div class="ops-form-group">
                      <label class="ops-label-cinematic" for="contact-email">Secure Email Address</label>
                      <input type="email" id="contact-email" class="ops-input-cinematic" required placeholder="e.g. john@example.com">
                    </div>
                    <div class="ops-form-group">
                      <label class="ops-label-cinematic" for="contact-topic">Inquiry Topic</label>
                      <select id="contact-topic" class="ops-select-cinematic">
                        <option value="delivery">Delivery Assistance</option>
                        <option value="subscriptions">Weekly Box Subscription</option>
                        <option value="organic-claims">Organic Certifications</option>
                        <option value="feedback">Feedback & Suggestions</option>
                      </select>
                    </div>
                    <div class="ops-form-group">
                      <label class="ops-label-cinematic" for="contact-msg">Message & Context</label>
                      <textarea id="contact-msg" class="ops-input-cinematic" required rows="3" placeholder="How can our cooperative team support you today?"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; border-radius: 8px; font-weight: 700; padding: 12px;">Dispatch Message</button>
                  </form>
                  <div id="contact-success-area" style="margin-top: 10px;"></div>
                </div>

                <!-- Pane 2: Callback & Support Ticket Generator -->
                <div class="console-pane" id="pane-callback">
                  <div id="callback-input-form-container">
                    <form id="ops-callback-form" style="display: flex; flex-direction: column; gap: 12px;">
                      <div class="ops-form-group">
                        <label class="ops-label-cinematic" for="callback-phone">Callback Phone Number</label>
                        <input type="tel" id="callback-phone" class="ops-input-cinematic" required placeholder="e.g. +1 (555) 000-0000" pattern="[\+]?[0-9\s-\(\)]+">
                      </div>
                      <div class="ops-form-group">
                        <label class="ops-label-cinematic" for="callback-topic">Emergency Priority Level</label>
                        <select id="callback-topic" class="ops-select-cinematic" required>
                          <option value="immediate">General Sourcing Inquiry (Low)</option>
                          <option value="billing">Subscription Billing Issues (Medium)</option>
                          <option value="freshness">Produce Freshness Discrepancy (HIGH)</option>
                          <option value="delivery">Missed Daily Delivery Route (HIGH)</option>
                        </select>
                      </div>
                      <div class="ops-form-group">
                        <label class="ops-label-cinematic" for="callback-slot">Preferred Callback Window</label>
                        <select id="callback-slot" class="ops-select-cinematic" required>
                          <option value="Immediate">Instant Priority Callback (1-2 min wait)</option>
                          <option value="30mins">Within 30 minutes</option>
                          <option value="2hours">Within 2 hours</option>
                          <option value="tomorrow">Tomorrow Morning (9AM - 11AM)</option>
                        </select>
                      </div>
                      <button type="submit" class="btn btn-accent" style="width: 100%; border-radius: 8px; font-weight: 700; padding: 12px; color: #fff;">Print Support Ticket & Queue</button>
                    </form>
                  </div>
                  <!-- Support Ticket Container (rendered in physical receipt style upon submit) -->
                  <div id="callback-ticket-area" style="display: none; flex-direction: column; align-items: center; justify-content: center; width: 100%;">
                    <!-- Populated via JS -->
                  </div>
                </div>

              </div>
            </div>

            <!-- Right Console: Holographic Chatbot Terminal -->
            <div class="cinematic-3d-console scroll-reveal" data-delay="3" id="holo-chatbot-3d-wrapper">
              <div class="console-card-glass" style="min-height: 480px;">
                <div class="console-header-block">
                  <h3>
                    <span style="font-size: 20px;">🤖</span> Holo-Assistant Node
                  </h3>
                  <p style="font-size: 0.78rem; color: var(--color-sage); margin: 0;">Interact with our active neural network. Ask anything about organic claims, carbon metrics, or deliveries.</p>
                </div>

                <!-- Holo Chat Screen -->
                <div class="holo-chat-terminal">
                  <div class="chat-screen-wrapper" id="chatbot-messages">
                    <div class="chat-bubble-hologram chat-bubble-hologram-ai">
                      Greetings! I am the GreenBasket automated operations coordinator. How may I direct your organic food inquiries today? Select a prompt chip or type in custom questions.
                    </div>
                  </div>
                </div>

                <!-- Quick Prompt Suggestion Chips -->
                <div style="margin-bottom: 8px;">
                  <span style="font-size: 0.72rem; font-weight: 700; color: var(--color-secondary); text-transform: uppercase;">Suggested Audits:</span>
                  <div class="quick-chips-wrapper">
                    <button class="chat-chip-btn" data-chat-q="delivery">Delivery Suburbs</button>
                    <button class="chat-chip-btn" data-chat-q="organic">Pesticide Certification</button>
                    <button class="chat-chip-btn" data-chat-q="freshness">24h Freshness Guarantee</button>
                    <button class="chat-chip-btn" data-chat-q="ai">AI Diet Scopes</button>
                  </div>
                </div>

                <!-- Chat Keyboard Input Bar -->
                <div class="holo-chat-input-bar">
                  <input type="text" id="holo-chat-input" class="chat-text-input" placeholder="Type custom question e.g. return policy..." aria-label="Ask chatbot a question">
                  <button class="btn btn-primary" id="holo-chat-submit-btn" style="padding: 10px 18px; border-radius: 8px;">Ask</button>
                </div>

              </div>
            </div>

          </div>

          <!-- 3. Physical stacked folder FAQs -->
          <div class="faq-section scroll-reveal" data-delay="2" style="margin-top: var(--spacing-xxl);">
            <h3 style="text-align: center; margin-bottom: var(--spacing-xl); font-family: var(--font-headings); font-size: 1.8rem; color: var(--color-primary);">Operations Registry & FAQs</h3>
            <div class="faq-folders-deck" id="faq-accordion-list">
              <!-- FAQs folders injected dynamically by JS -->
            </div>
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

      <!-- 9. ACCOUNT PAGE -->
      <section id="account-page" class="page-section ${currentTab === 'account' ? 'active' : ''}">
        ${renderAccountPageContent()}
      </section>

    </main>

    <!-- SHOPPING BASKET DRAWER OVERLAY -->
    <div class="basket-overlay" id="basket-drawer"></div>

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

    <!-- LOGIN/SIGNUP GLASSMORPHIC 3D MODAL -->
    <div class="modal-backdrop" id="login-modal">
      <div class="login-3d-scene">
        <!-- Floating 3D Organic Particles (Parallax) -->
        <div class="login-particles-bg">
          <span class="floating-glass-leaf leaf-1">🍃</span>
          <span class="floating-glass-leaf leaf-2">🍋</span>
          <span class="floating-glass-leaf leaf-3">🍎</span>
          <span class="floating-glass-leaf leaf-4">🌱</span>
          <span class="floating-glass-leaf leaf-5">✨</span>
        </div>
        
        <!-- 3D Card -->
        <div class="login-card-3d" id="login-card-3d">
          
          <button class="login-modal-close-3d" id="login-modal-close" aria-label="Close modal">&times;</button>
          
          <!-- FACE 1: SIGN IN (FRONT) -->
          <div class="login-card-face face-front">
            <div class="face-header">
              <div class="rotating-seal-container">
                <div class="rotating-seal">🔑</div>
              </div>
              <h2 class="cinematic-title">Welcome Back</h2>
              <p class="cinematic-subtitle">Access your organic workspace</p>
            </div>
            
            <div class="login-error-banner" id="signin-error-banner" style="display: none;"></div>
            
            <form id="signin-form" class="cinematic-form">
              <div class="input-group-3d">
                <input type="email" id="signin-email" placeholder=" " required />
                <label for="signin-email">Email Address</label>
                <span class="input-glow-line"></span>
              </div>
              
              <div class="input-group-3d">
                <input type="password" id="signin-password" placeholder=" " required />
                <label for="signin-password">Password</label>
                <button type="button" class="password-toggle-btn-3d" aria-label="Toggle password visibility">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </button>
                <span class="input-glow-line"></span>
              </div>
              
              <div class="form-actions-3d">
                <label class="remember-checkbox-3d">
                  <input type="checkbox" id="signin-remember" checked />
                  <span class="checkbox-box"></span>
                  Remember me
                </label>
                <button type="button" id="forgot-password-link" class="forgot-link-3d">Forgot Password?</button>
              </div>
              
              <button type="submit" class="btn-cinematic-3d btn-primary-3d">
                <span class="btn-text">Log In</span>
                <div class="spinner-btn-3d" style="display: none;"></div>
              </button>
            </form>
            
            <div class="social-divider-3d">
              <span>Or Connect Via</span>
            </div>
            
            <div class="social-grid-3d">
              <button type="button" class="social-btn-3d google-btn">
                <svg viewBox="0 0 24 24" style="width: 16px; height: 16px;"><path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13A5.85 5.85 0 0 1 8 12.7c0-3.228 2.617-5.85 5.85-5.85 1.455 0 2.785.534 3.813 1.41l3.076-3.075C18.847 3.447 16.516 2.3 13.85 2.3c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75c5.385 0 9.75-4.365 9.75-9.75h-11.36z"></path></svg>
                Google
              </button>
              <button type="button" class="social-btn-3d apple-btn">
                <svg viewBox="0 0 24 24" style="width: 16px; height: 16px;"><path fill="#000" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94 1.07.08 2.15-.52 2.81-1.33z"></path></svg>
                Apple
              </button>
            </div>
            
            <div class="face-footer">
              <p>Don't have an account? <button type="button" id="go-to-signup" class="toggle-link-3d">Create one</button></p>
            </div>
          </div>
          
          <!-- FACE 2: CREATE ACCOUNT (BACK) -->
          <div class="login-card-face face-back">
            <div class="face-header">
              <div class="rotating-seal-container">
                <div class="rotating-seal">🌱</div>
              </div>
              <h2 class="cinematic-title">Join GreenBasket</h2>
              <p class="cinematic-subtitle">Start eating fresh & organic</p>
            </div>
            
            <div class="login-error-banner" id="signup-error-banner" style="display: none;"></div>
            
            <form id="signup-form" class="cinematic-form">
              <div class="input-group-3d">
                <input type="text" id="signup-name" placeholder=" " required />
                <label for="signup-name">Full Name</label>
                <span class="input-glow-line"></span>
              </div>
              
              <div class="input-group-3d">
                <input type="email" id="signup-email" placeholder=" " required />
                <label for="signup-email">Email Address</label>
                <span class="input-glow-line"></span>
              </div>
              
              <div class="input-group-3d">
                <input type="password" id="signup-password" placeholder=" " required />
                <label for="signup-password">Password</label>
                <button type="button" class="password-toggle-btn-3d" aria-label="Toggle password visibility">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </button>
                <span class="input-glow-line"></span>
                
                <!-- Dynamic Vine Password Strength Bar -->
                <div class="password-strength-vine-container">
                  <div class="password-strength-vine" id="signup-password-strength-vine"></div>
                  <span class="password-strength-text" id="signup-password-strength-text">Safety rating: empty</span>
                </div>
              </div>
              
              <label class="remember-checkbox-3d" style="align-items: flex-start;">
                <input type="checkbox" id="signup-agree" required />
                <span class="checkbox-box" style="margin-top: 3px;"></span>
                <span style="font-size: 0.72rem; line-height: 1.3;">I agree to the <span style="color: var(--color-primary); font-weight: 800;">Terms</span> and <span style="color: var(--color-primary); font-weight: 800;">Privacy Policy</span>.</span>
              </label>
              
              <button type="submit" class="btn-cinematic-3d btn-primary-3d" style="margin-top: 5px;">
                <span class="btn-text">Create Account</span>
                <div class="spinner-btn-3d" style="display: none;"></div>
              </button>
            </form>
            
            <div class="face-footer">
              <p>Already a member? <button type="button" id="go-to-signin" class="toggle-link-3d">Sign In</button></p>
            </div>
          </div>
          
          <!-- FACE 3: FORGOT PASSWORD (ROTATED X) -->
          <div class="login-card-face face-forgot">
            <div class="face-header">
              <div class="rotating-seal-container">
                <div class="rotating-seal">🍃</div>
              </div>
              <h2 class="cinematic-title">Reset Security</h2>
              <p class="cinematic-subtitle">Input your registered email</p>
            </div>
            
            <div class="login-error-banner" id="forgot-error-banner" style="display: none;"></div>
            
            <form id="forgot-form" class="cinematic-form">
              <div class="input-group-3d">
                <input type="email" id="forgot-email" placeholder=" " required />
                <label for="forgot-email">Registered Email</label>
                <span class="input-glow-line"></span>
              </div>
              
              <div class="forgot-button-row" style="display: flex; gap: 12px; margin-top: 15px; width: 100%;">
                <button type="button" id="forgot-back-btn-3d" class="btn-cinematic-3d btn-secondary-3d" style="flex: 1;">
                  Back
                </button>
                <button type="submit" class="btn-cinematic-3d btn-primary-3d" style="flex: 2;">
                  <span class="btn-text">Send Email</span>
                  <div class="spinner-btn-3d" style="display: none;"></div>
                </button>
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </div>

    <!-- TOAST NOTIFICATION CONTAINER -->
    <div id="login-toast" class="login-toast"></div>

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
    initHomeInteractiveFeatures();
  } else if (currentTab === 'about') {
    initAboutPage();
  } else if (currentTab === 'planner') {
    initPlannerPage();
  } else if (currentTab === 'farmers') {
    initFarmersHub();
    if (farmersActiveTab === 'growers') {
      renderFarmersList();
    } else if (farmersActiveTab === 'map') {
      renderFarmersMap();
      renderFarmersRegistry();
    } else if (farmersActiveTab === 'booking') {
      initFarmBookingForm();
      renderBookingStatusPanel();
      initFarmersSowingTimeline();
    }
  } else if (currentTab === 'subscriptions') {
    if (!activeSubscription) {
      render3DBoxVisualizer();
    } else {
      renderActiveDashboard();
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
      } else if (tab === 'subscriptions') {
        if (!activeSubscription) {
          render3DBoxVisualizer();
        } else {
          renderActiveDashboard();
        }
      } else if (tab === 'planner') {
        initPlannerPage();
      } else if (tab === 'farmers') {
        initFarmersHub();
        if (farmersActiveTab === 'growers') {
          renderFarmersList();
        } else if (farmersActiveTab === 'map') {
          renderFarmersMap();
          renderFarmersRegistry();
        } else if (farmersActiveTab === 'booking') {
          initFarmBookingForm();
          renderBookingStatusPanel();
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

  if (basketBtn && basketDrawer) {
    basketBtn.addEventListener('click', () => {
      renderBasketList();
      basketDrawer.classList.add('open');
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
      
      // Dynamic Confetti stream arc to basket
      triggerBasketConfetti(buildBoxCta);

      addToBasket({
        id: `box-${subscriptionConfig.tier}`,
        name: selectedBoxName,
        price: price,
        unit: `${subscriptionConfig.size} (${subscriptionConfig.frequency})`
      });

      // Save Active Subscription
      activeSubscription = {
        tier: subscriptionConfig.tier,
        size: subscriptionConfig.size,
        frequency: subscriptionConfig.frequency,
        diet: subscriptionConfig.diet,
        day: subscriptionConfig.day,
        price: price,
        status: 'active'
      };

      const successArea = document.querySelector('#sub-success-message');
      if (successArea) {
        successArea.innerHTML = `
          <div class="success-msg" style="background-color: var(--color-primary-light); color: var(--color-primary); border-color: var(--color-primary);">
            Success! Initiating your ${selectedBoxName} subscription...
          </div>
        `;
      }

      // Smooth transition to Active Subscription Dashboard
      setTimeout(() => {
        renderApp();
      }, 1400);
    });
  }

  // Active Subscription Dashboard Event Listeners
  const subStatusToggle = document.querySelector('#sub-status-toggle');
  if (subStatusToggle) {
    subStatusToggle.addEventListener('click', () => {
      if (activeSubscription) {
        activeSubscription.status = activeSubscription.status === 'active' ? 'paused' : 'active';
        renderApp();
      }
    });
  }

  const subEditBtn = document.querySelector('#sub-edit-btn');
  if (subEditBtn) {
    subEditBtn.addEventListener('click', () => {
      // Return to State A builder with preloaded active configuration
      if (activeSubscription) {
        subscriptionConfig = {
          tier: activeSubscription.tier,
          size: activeSubscription.size,
          frequency: activeSubscription.frequency,
          diet: activeSubscription.diet,
          day: activeSubscription.day
        };
      }
      activeSubscription = null;
      renderApp();
      render3DBoxVisualizer();
      
      const configSec = document.querySelector('#box-configurator');
      if (configSec) {
        configSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  const subCancelBtn = document.querySelector('#sub-cancel-btn');
  if (subCancelBtn) {
    subCancelBtn.addEventListener('click', () => {
      triggerCancelModal();
    });
  }

  // AI Meal Planner Action & Rebuild
  window.initPlannerPage = function() {
    const setupView = document.querySelector('#planner-setup-view');
    const outputDisplay = document.querySelector('#planner-output-display');
    if (!setupView || !outputDisplay) return;

    // Setup mode switcher listeners
    const modeQuizBtn = document.querySelector('#mode-quiz-btn');
    const modeQuickBtn = document.querySelector('#mode-quick-btn');
    
    if (modeQuizBtn) {
      modeQuizBtn.addEventListener('click', () => {
        plannerIsQuizMode = true;
        if (modeQuizBtn) modeQuizBtn.classList.add('active');
        if (modeQuickBtn) modeQuickBtn.classList.remove('active');
        renderPlannerUI();
      });
    }
    
    if (modeQuickBtn) {
      modeQuickBtn.addEventListener('click', () => {
        plannerIsQuizMode = false;
        if (modeQuickBtn) modeQuickBtn.classList.add('active');
        if (modeQuizBtn) modeQuizBtn.classList.remove('active');
        renderPlannerUI();
      });
    }

    renderPlannerUI();
  };

  window.renderPlannerUI = function() {
    const setupView = document.querySelector('#planner-setup-view');
    const outputDisplay = document.querySelector('#planner-output-display');
    if (!setupView || !outputDisplay) return;

    // --- 1. RENDER LEFT CONFIG SIDEBAR ---
    if (plannerIsQuizMode) {
      // Quiz Mode Setup HTML
      const progressPercent = ((plannerWizardStep - 1) / 3) * 100;
      
      let stepContentHTML = '';
      if (plannerWizardStep === 1) {
        stepContentHTML = `
          <h3 style="color: var(--color-primary); margin-bottom: 4px;">Primary Goal</h3>
          <p style="font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);">What is your core health or lifestyle focus?</p>
          
          <div class="goal-choice-card ${plannerConfig.goal === 'clean-eating' ? 'active' : ''}" data-goal-val="clean-eating">
            <div class="goal-card-icon">🥗</div>
            <div class="goal-card-details">
              <h4>Clean Eating & Wellness</h4>
              <p>Organic whole foods, seasonal fruits, high dietary fiber.</p>
            </div>
          </div>
          
          <div class="goal-choice-card ${plannerConfig.goal === 'weight-loss' ? 'active' : ''}" data-goal-val="weight-loss">
            <div class="goal-card-icon">⚖️</div>
            <div class="goal-card-details">
              <h4>Weight Management</h4>
              <p>Calorie-conscious portions, low fats, nutrient density.</p>
            </div>
          </div>
          
          <div class="goal-choice-card ${plannerConfig.goal === 'fitness' ? 'active' : ''}" data-goal-val="fitness">
            <div class="goal-card-icon">⚡</div>
            <div class="goal-card-details">
              <h4>Strength & Fitness</h4>
              <p>Protein-packed meal kits, slow carbs, recovery snacks.</p>
            </div>
          </div>
        `;
      } else if (plannerWizardStep === 2) {
        stepContentHTML = `
          <h3 style="color: var(--color-primary); margin-bottom: 4px;">Diet & Allergies</h3>
          <p style="font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);">Select diet preferences and input exclusion triggers.</p>
          
          <label class="planner-form-label" style="margin-bottom: 6px;">Diet Preference</label>
          <div class="diet-chips-grid">
            <button class="diet-chip-btn ${plannerConfig.diet === 'vegan' ? 'active' : ''}" data-diet-val="vegan">Vegan</button>
            <button class="diet-chip-btn ${plannerConfig.diet === 'vegetarian' ? 'active' : ''}" data-diet-val="vegetarian">Vegetarian</button>
            <button class="diet-chip-btn ${plannerConfig.diet === 'gluten-free' ? 'active' : ''}" data-diet-val="gluten-free">Gluten-Free</button>
            <button class="diet-chip-btn ${plannerConfig.diet === 'high-protein' ? 'active' : ''}" data-diet-val="high-protein">High-Protein</button>
            <button class="diet-chip-btn ${plannerConfig.diet === 'low-sugar' ? 'active' : ''}" data-diet-val="low-sugar">Low-Sugar</button>
          </div>
          
          <label class="planner-form-label" style="margin-bottom: 6px;">Exclude Allergens</label>
          <div class="allergy-input-wrapper">
            <div class="allergy-chips-list" id="allergy-chips-list">
              ${plannerConfig.allergies.map(a => `
                <span class="allergy-chip">
                  ${a}
                  <button class="allergy-chip-remove" data-remove-allergy="${a}">&times;</button>
                </span>
              `).join('')}
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <input type="text" class="allergy-text-input" id="allergy-text-input" placeholder="Type allergen and press enter (e.g. soy, peanut)">
              <button class="btn btn-primary" id="add-allergy-btn" style="padding: 4px 12px; font-size: 0.8rem; border-radius: 4px;">Add</button>
            </div>
          </div>
        `;
      } else if (plannerWizardStep === 3) {
        stepContentHTML = `
          <h3 style="color: var(--color-primary); margin-bottom: 4px;">Meals & Budget</h3>
          <p style="font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);">Fine-tune meal count and weekly grocery spend.</p>
          
          <label class="planner-form-label" style="margin-bottom: 6px;">Meals per Day</label>
          <div class="meals-selection-grid" style="margin-bottom: var(--spacing-md);">
            <button class="meal-select-btn ${plannerConfig.meals === '2' ? 'active' : ''}" data-meals-val="2">2 Meals + 1 Snack</button>
            <button class="meal-select-btn ${plannerConfig.meals === '3' ? 'active' : ''}" data-meals-val="3">3 Meals + 1 Snack</button>
          </div>
          
          <label class="planner-form-label" style="margin-bottom: 6px;">Target Weekly Budget</label>
          <div class="budget-slider-wrapper">
            <div class="budget-val-display">
              <span style="font-size: 0.82rem; color: var(--color-text-muted);">Weekly Max</span>
              <span class="budget-val-num" id="budget-val-num">$${plannerConfig.budget}</span>
            </div>
            <input type="range" min="20" max="150" step="5" value="${plannerConfig.budget}" class="custom-range-slider" id="planner-budget-slider">
          </div>
        `;
      } else if (plannerWizardStep === 4) {
        stepContentHTML = `
          <h3 style="color: var(--color-primary); margin-bottom: 4px;">Preferred Categories</h3>
          <p style="font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);">Select at least one product category to focus on.</p>
          
          <div class="category-choices-grid" style="margin-bottom: var(--spacing-md);">
            <div class="category-choice-card ${plannerConfig.categories.includes('Fresh Produce') ? 'active' : ''}" data-cat-val="Fresh Produce">
              <span class="category-icon">🥦</span>
              <span>Fresh Produce</span>
            </div>
            <div class="category-choice-card ${plannerConfig.categories.includes('Organic Pantry') ? 'active' : ''}" data-cat-val="Organic Pantry">
              <span class="category-icon">🌾</span>
              <span>Pantry Grains</span>
            </div>
            <div class="category-choice-card ${plannerConfig.categories.includes('Dairy Alternatives') ? 'active' : ''}" data-cat-val="Dairy Alternatives">
              <span class="category-icon">🥛</span>
              <span>Dairy Alts</span>
            </div>
            <div class="category-choice-card ${plannerConfig.categories.includes('Healthy Snacks') ? 'active' : ''}" data-cat-val="Healthy Snacks">
              <span class="category-icon">🥜</span>
              <span>Healthy Snacks</span>
            </div>
            <div class="category-choice-card ${plannerConfig.categories.includes('Meal Kits') ? 'active' : ''}" data-cat-val="Meal Kits">
              <span class="category-icon">🍲</span>
              <span>Meal Kits</span>
            </div>
          </div>
        `;
      }

      setupView.innerHTML = `
        <div class="wizard-stepper-header">
          <div class="wizard-progress-track">
            <div class="wizard-progress-bar" style="width: ${progressPercent}%;"></div>
          </div>
          <div class="wizard-steps-indicators">
            <div class="wizard-step-node ${plannerWizardStep >= 1 ? 'active' : ''} ${plannerWizardStep > 1 ? 'completed' : ''}">1</div>
            <div class="wizard-step-node ${plannerWizardStep >= 2 ? 'active' : ''} ${plannerWizardStep > 2 ? 'completed' : ''}">2</div>
            <div class="wizard-step-node ${plannerWizardStep >= 3 ? 'active' : ''} ${plannerWizardStep > 3 ? 'completed' : ''}">3</div>
            <div class="wizard-step-node ${plannerWizardStep >= 4 ? 'active' : ''} ${plannerWizardStep > 4 ? 'completed' : ''}">4</div>
          </div>
        </div>
        
        <div class="wizard-step-content" style="margin-bottom: var(--spacing-lg);">
          ${stepContentHTML}
        </div>
        
        <div style="display: flex; justify-content: space-between; gap: var(--spacing-sm);">
          ${plannerWizardStep > 1 ? '<button class="btn btn-secondary" id="planner-prev-step" style="flex: 1;">Back</button>' : ''}
          ${plannerWizardStep < 4 ? `<button class="btn btn-primary" id="planner-next-step" style="flex: 1;">Next Step</button>` : `<button class="btn btn-primary" id="planner-submit-btn" style="flex: 1; box-shadow: 0 4px 15px rgba(170, 204, 145, 0.4);">Generate 🚀</button>`}
        </div>
      `;
    } else {
      // Quick Setup Form HTML
      setupView.innerHTML = `
        <h3 style="color: var(--color-primary); margin-bottom: var(--spacing-sm);">Quick Profile</h3>
        
        <div class="planner-form-group">
          <label class="planner-form-label">Lifestyle Goal</label>
          <select id="planner-goal" class="config-select-native">
            <option value="clean-eating" ${plannerConfig.goal === 'clean-eating' ? 'selected' : ''}>Clean Eating & Wellness</option>
            <option value="weight-loss" ${plannerConfig.goal === 'weight-loss' ? 'selected' : ''}>Weight Management</option>
            <option value="fitness" ${plannerConfig.goal === 'fitness' ? 'selected' : ''}>Active Strength & Fitness</option>
          </select>
        </div>

        <div class="planner-form-group">
          <label class="planner-form-label">Diet Preference</label>
          <select id="planner-diet" class="config-select-native">
            <option value="vegan" ${plannerConfig.diet === 'vegan' ? 'selected' : ''}>Vegan</option>
            <option value="vegetarian" ${plannerConfig.diet === 'vegetarian' ? 'selected' : ''}>Vegetarian</option>
            <option value="gluten-free" ${plannerConfig.diet === 'gluten-free' ? 'selected' : ''}>Gluten-Free</option>
            <option value="high-protein" ${plannerConfig.diet === 'high-protein' ? 'selected' : ''}>High-Protein</option>
            <option value="low-sugar" ${plannerConfig.diet === 'low-sugar' ? 'selected' : ''}>Low-Sugar</option>
          </select>
        </div>

        <div class="planner-form-group">
          <label class="planner-form-label">Meals per Day</label>
          <select id="planner-meals" class="config-select-native">
            <option value="2" ${plannerConfig.meals === '2' ? 'selected' : ''}>2 meals + 1 snack</option>
            <option value="3" ${plannerConfig.meals === '3' ? 'selected' : ''}>3 meals + 1 snack</option>
          </select>
        </div>

        <div class="planner-form-group">
          <label class="planner-form-label">Allergies (Exclusions)</label>
          <div class="allergy-input-wrapper">
            <div class="allergy-chips-list" id="allergy-chips-list">
              ${plannerConfig.allergies.map(a => `
                <span class="allergy-chip">
                  ${a}
                  <button class="allergy-chip-remove" data-remove-allergy="${a}">&times;</button>
                </span>
              `).join('')}
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <input type="text" class="allergy-text-input" id="allergy-text-input" placeholder="Type allergen and press enter">
              <button class="btn btn-primary" id="add-allergy-btn" style="padding: 4px 12px; font-size: 0.8rem; border-radius: 4px;">Add</button>
            </div>
          </div>
        </div>

        <div class="planner-form-group">
          <label class="planner-form-label">Weekly Budget Target</label>
          <div class="budget-slider-wrapper">
            <div class="budget-val-display">
              <span style="font-size: 0.82rem; color: var(--color-text-muted);">Weekly Limit</span>
              <span class="budget-val-num" id="budget-val-num">$${plannerConfig.budget}</span>
            </div>
            <input type="range" min="20" max="150" step="5" value="${plannerConfig.budget}" class="custom-range-slider" id="planner-budget-slider">
          </div>
        </div>

        <button class="btn btn-primary" id="planner-submit-btn" style="width: 100%; margin-top: var(--spacing-sm); box-shadow: 0 4px 15px rgba(170, 204, 145, 0.4);">Generate Recommendations 🚀</button>
      `;
    }

    // --- 2. RENDER RIGHT DISPLAY PANEL ---
    if (plannerIsScanning) {
      // Cinematic Holographic Scanner HTML
      outputDisplay.innerHTML = `
        <div class="hologram-scanner">
          <div class="scanner-matrix-grid"></div>
          <div class="scanner-beam-line"></div>
          <div class="pulsing-hologram-core"></div>
          <span class="scanner-status-text">INTEGRITY REGISTRY ACTIVE</span>
          <p style="color: rgba(255,255,255,0.4); font-size: 0.8rem; font-family: monospace; margin-bottom: var(--spacing-md);">Running Organic AI Heuristic scans...</p>
          <div class="scanner-progress-container">
            <div class="scanner-progress-fill"></div>
          </div>
          <div class="scanner-terminal-log" id="scanner-terminal-log">
            <!-- Appended via JavaScript interval -->
          </div>
        </div>
      `;
    } else if (!plannerGeneratedPlan) {
      // Empty/Disclaimer State HTML
      outputDisplay.innerHTML = `
        <div class="glass-panel-3d" style="min-height: 480px; display: flex; flex-direction: column; justify-content: center; text-align: center; border-style: dashed; border-color: var(--color-sage);">
          <span style="font-size: 4rem; display: block; margin-bottom: var(--spacing-md); animation: floatingGently 3s infinite ease-in-out alternate;">🥗</span>
          <h3 style="color: var(--color-primary); font-family: var(--font-headings); font-weight: 800; font-size: 1.6rem; margin-bottom: 8px;">Compile Your Sourcing Schedule</h3>
          <p style="color: var(--color-text-muted); max-width: 480px; margin: 0 auto var(--spacing-lg); font-size: 0.92rem;">
            Select your weekly diet target, configure lifestyle macros, and click "Generate" to optimize farm sourcing.
          </p>
          
          <div class="planner-disclaimer" style="max-width: 500px; margin: 0 auto; text-align: left;">
            <strong>Important AI Disclaimer:</strong> AI meal and product suggestions are provided for general lifestyle support only. They are not medical or dietary treatment advice. Customers with allergies or medical conditions must check product labels carefully and consult professionals.
          </div>
        </div>
      `;
    } else {
      // Generated Calendar Results & Telemetry Dashboard HTML
      const activeDayIdx = plannerConfig.activeDayIndex || 0;
      const days = plannerGeneratedPlan.days;
      const activeDay = days[activeDayIdx];
      
      // Calculate Telemetry totals
      let planTotalCost = plannerGeneratedPlan.totalCost;
      let planAvgCalories = plannerGeneratedPlan.avgCalories;
      let carbonSaved = plannerGeneratedPlan.carbonSaved;

      // Carb, Protein, Fat percentage bars
      let carbsPercent = 45;
      let proteinPercent = 30;
      let fatPercent = 25;
      if (plannerConfig.goal === 'weight-loss') {
        carbsPercent = 35; proteinPercent = 40; fatPercent = 25;
      } else if (plannerConfig.goal === 'fitness') {
        carbsPercent = 35; proteinPercent = 45; fatPercent = 20;
      }

      // Budget gauge color class
      const budgetProgress = (planTotalCost / plannerConfig.budget) * 100;
      let budgetBarColor = 'var(--color-primary)';
      if (budgetProgress > 100) {
        budgetBarColor = 'var(--color-accent-brown)';
      } else if (budgetProgress > 80) {
        budgetBarColor = 'var(--color-secondary)';
      }

      outputDisplay.innerHTML = `
        <div class="results-container">
          
          <!-- Telemetry Dashboard -->
          <div class="telemetry-dashboard-grid">
            <!-- Calories -->
            <div class="telemetry-dashboard-card">
              <span class="telemetry-title">⚡ Average Daily Calories</span>
              <div class="telemetry-value-display">
                <span class="telemetry-number">${planAvgCalories}</span>
                <span style="font-size: 0.8rem; color: var(--color-text-muted); font-weight: 600;">kcal/day</span>
              </div>
              <div class="telemetry-bar-outer">
                <div class="telemetry-bar-fill" style="width: ${Math.min(100, (planAvgCalories / 3000) * 100)}%; background: var(--color-primary);"></div>
              </div>
            </div>

            <!-- Macronutrients -->
            <div class="telemetry-dashboard-card">
              <span class="telemetry-title">📊 Macro-Nutrient Splits</span>
              <div style="display: flex; flex-direction: column; gap: 4px; margin-top: 4px;">
                <div style="display: flex; justify-content: space-between; font-size: 0.7rem; font-weight: 700; color: var(--color-text-dark);">
                  <span>Carbs: ${carbsPercent}%</span>
                  <span>Protein: ${proteinPercent}%</span>
                  <span>Fat: ${fatPercent}%</span>
                </div>
                <div class="telemetry-bar-outer" style="display: flex; height: 6px;">
                  <div style="width: ${carbsPercent}%; height: 100%; background: #4caf50;"></div>
                  <div style="width: ${proteinPercent}%; height: 100%; background: #2196f3;"></div>
                  <div style="width: ${fatPercent}%; height: 100%; background: #ff9800;"></div>
                </div>
              </div>
            </div>

            <!-- Budget Gauge -->
            <div class="telemetry-dashboard-card">
              <span class="telemetry-title">💰 Budget Optimization</span>
              <div class="telemetry-value-display">
                <span class="telemetry-number">$${planTotalCost.toFixed(2)}</span>
                <span style="font-size: 0.78rem; color: var(--color-text-muted); font-weight: 600;">Limit: $${plannerConfig.budget}</span>
              </div>
              <div class="telemetry-bar-outer">
                <div class="telemetry-bar-fill" style="width: ${Math.min(100, budgetProgress)}%; background: ${budgetBarColor};"></div>
              </div>
            </div>

            <!-- Eco Carbon Badge -->
            <div class="carbon-badge-container">
              <div class="carbon-badge-leaf">🌱</div>
              <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.7rem; text-transform: uppercase; font-weight: 800; color: var(--color-primary); letter-spacing: 0.05em;">CO2 Emissions Prevented</span>
                <strong style="font-size: 1.15rem; color: var(--color-primary); font-family: var(--font-headings);">${carbonSaved.toFixed(1)} kg CO2 Offset</strong>
                <span style="font-size: 0.7rem; color: var(--color-text-muted);">Sourced purely from local farms</span>
              </div>
            </div>
          </div>

          <!-- Weekly Days Navigation -->
          <div class="calendar-days-nav">
            ${days.map((d, index) => {
              const isActive = index === activeDayIdx;
              const dayShorts = { Monday: 'MON', Tuesday: 'TUE', Wednesday: 'WED', Thursday: 'THU', Friday: 'FRI', Saturday: 'SAT', Sunday: 'SUN' };
              return `
                <button class="calendar-day-tab ${isActive ? 'active' : ''}" data-day-index="${index}">
                  <span class="day-short">${dayShorts[d.dayName]}</span>
                  <span class="day-name">${d.dayName === 'Saturday' || d.dayName === 'Sunday' ? 'WE' : 'WD'}</span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Day Meals Grid -->
          <div class="day-plan-pane active">
            <h3 style="color: var(--color-primary); border-bottom: 1.5px dashed var(--color-sage); padding-bottom: 6px; font-family: var(--font-headings); font-size: 1.35rem; display: flex; align-items: center; gap: 8px;">
              <span>📅</span> ${activeDay.dayName} Organic Menu Sourcing
            </h3>
            
            <div class="meals-list-layout">
              <!-- Breakfast Card -->
              <div class="meal-3d-card">
                <span class="meal-badge-type breakfast">Breakfast</span>
                <h4 class="meal-title-3d">${activeDay.meals.breakfast.title}</h4>
                <p class="meal-desc-3d">${activeDay.meals.breakfast.desc}</p>
                <div class="meal-nutrients-row">
                  <span>⚡ ${activeDay.meals.breakfast.calories} kcal</span>
                  <span>🧬 Carbs: 55g</span>
                  <span>💪 Protein: 12g</span>
                </div>
                
                <div class="meal-product-attachment">
                  <div class="meal-product-info">
                    <span class="meal-product-name">${activeDay.meals.breakfast.product.name}</span>
                    <span class="meal-product-price">$${activeDay.meals.breakfast.product.price.toFixed(2)}</span>
                  </div>
                  <button class="meal-product-add-btn ${basket.some(item => item.id === activeDay.meals.breakfast.product.id) ? 'added' : ''}" data-add-meal-product-id="${activeDay.meals.breakfast.product.id}">
                    ${basket.some(item => item.id === activeDay.meals.breakfast.product.id) ? 'Added ✔' : 'Add'}
                  </button>
                </div>
              </div>

              <!-- Lunch Card -->
              <div class="meal-3d-card">
                <span class="meal-badge-type lunch">Lunch</span>
                <h4 class="meal-title-3d">${activeDay.meals.lunch.title}</h4>
                <p class="meal-desc-3d">${activeDay.meals.lunch.desc}</p>
                <div class="meal-nutrients-row">
                  <span>⚡ ${activeDay.meals.lunch.calories} kcal</span>
                  <span>🧬 Carbs: 65g</span>
                  <span>💪 Protein: 18g</span>
                </div>
                
                <div class="meal-product-attachment">
                  <div class="meal-product-info">
                    <span class="meal-product-name">${activeDay.meals.lunch.product.name}</span>
                    <span class="meal-product-price">$${activeDay.meals.lunch.product.price.toFixed(2)}</span>
                  </div>
                  <button class="meal-product-add-btn ${basket.some(item => item.id === activeDay.meals.lunch.product.id) ? 'added' : ''}" data-add-meal-product-id="${activeDay.meals.lunch.product.id}">
                    ${basket.some(item => item.id === activeDay.meals.lunch.product.id) ? 'Added ✔' : 'Add'}
                  </button>
                </div>
              </div>

              <!-- Dinner Card -->
              <div class="meal-3d-card">
                <span class="meal-badge-type dinner">Dinner</span>
                <h4 class="meal-title-3d">${activeDay.meals.dinner.title}</h4>
                <p class="meal-desc-3d">${activeDay.meals.dinner.desc}</p>
                <div class="meal-nutrients-row">
                  <span>⚡ ${activeDay.meals.dinner.calories} kcal</span>
                  <span>🧬 Carbs: 75g</span>
                  <span>💪 Protein: 22g</span>
                </div>
                
                <div class="meal-product-attachment">
                  <div class="meal-product-info">
                    <span class="meal-product-name">${activeDay.meals.dinner.product.name}</span>
                    <span class="meal-product-price">$${activeDay.meals.dinner.product.price.toFixed(2)}</span>
                  </div>
                  <button class="meal-product-add-btn ${basket.some(item => item.id === activeDay.meals.dinner.product.id) ? 'added' : ''}" data-add-meal-product-id="${activeDay.meals.dinner.product.id}">
                    ${basket.some(item => item.id === activeDay.meals.dinner.product.id) ? 'Added ✔' : 'Add'}
                  </button>
                </div>
              </div>

              <!-- Snack Card -->
              <div class="meal-3d-card">
                <span class="meal-badge-type snack">Snack</span>
                <h4 class="meal-title-3d">${activeDay.meals.snack.title}</h4>
                <p class="meal-desc-3d">${activeDay.meals.snack.desc}</p>
                <div class="meal-nutrients-row">
                  <span>⚡ ${activeDay.meals.snack.calories} kcal</span>
                  <span>🧬 Carbs: 30g</span>
                  <span>💪 Protein: 8g</span>
                </div>
                
                <div class="meal-product-attachment">
                  <div class="meal-product-info">
                    <span class="meal-product-name">${activeDay.meals.snack.product.name}</span>
                    <span class="meal-product-price">$${activeDay.meals.snack.product.price.toFixed(2)}</span>
                  </div>
                  <button class="meal-product-add-btn ${basket.some(item => item.id === activeDay.meals.snack.product.id) ? 'added' : ''}" data-add-meal-product-id="${activeDay.meals.snack.product.id}">
                    ${basket.some(item => item.id === activeDay.meals.snack.product.id) ? 'Added ✔' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Actions Bar -->
          <div class="results-actions-bar">
            <button class="btn btn-secondary" id="planner-reset-btn">Reset Profile</button>
            <button class="btn btn-secondary" id="export-plan-btn">Export Prep Checklist 📋</button>
            <button class="btn btn-primary" id="add-all-suggest-btn" style="box-shadow: 0 4px 15px rgba(1, 45, 26, 0.2);">Add All Sourced Items ($${planTotalCost.toFixed(2)})</button>
          </div>

          <!-- AI Fine Tuning chat Console -->
          <div class="tuning-chat-console">
            <h4 style="color: var(--color-primary); font-family: var(--font-headings); font-size: 1.1rem; border-bottom: 1px solid var(--color-border); padding-bottom: 4px; display: flex; align-items: center; gap: 6px;">
              <span>💬</span> Fine-Tune Your Plan
            </h4>
            <div class="tuning-chat-messages" id="tuning-chat-messages">
              <div class="tuning-bubble ai">
                Hi! You can adjust your plan by typing commands like <strong>"make it vegan"</strong>, <strong>"remove nuts"</strong>, <strong>"add spinach"</strong>, or <strong>"reduce cost under $40"</strong>. Try it below!
              </div>
              ${plannerTuningLogs.map(log => `
                <div class="tuning-bubble ${log.sender}">${log.text}</div>
              `).join('')}
            </div>
            <div class="tuning-input-group">
              <input type="text" class="tuning-chat-input" id="tuning-chat-input" placeholder="Type plan adjustment instructions...">
              <button class="tuning-send-btn" id="tuning-send-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px; height:16px; color:#fff;">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>

        </div>
      `;
      
      // Auto scroll chat console
      const chatLogs = document.querySelector('#tuning-chat-messages');
      if (chatLogs) {
        chatLogs.scrollTop = chatLogs.scrollHeight;
      }
    }

    // --- 3. BIND EVENTS TO RENDERED ELEMENTS ---
    attachPlannerUIEvents();
  };

  window.attachPlannerUIEvents = function() {
    const setupView = document.querySelector('#planner-setup-view');
    const outputDisplay = document.querySelector('#planner-output-display');
    if (!setupView || !outputDisplay) return;

    // Prev step wizard
    const prevBtn = document.querySelector('#planner-prev-step');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (plannerWizardStep > 1) {
          plannerWizardStep -= 1;
          renderPlannerUI();
        }
      });
    }

    // Next step wizard
    const nextBtn = document.querySelector('#planner-next-step');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (plannerWizardStep < 4) {
          plannerWizardStep += 1;
          renderPlannerUI();
        }
      });
    }

    // Goal visual choices (Quiz step 1)
    document.querySelectorAll('.goal-choice-card').forEach(card => {
      card.addEventListener('click', () => {
        const goal = card.getAttribute('data-goal-val');
        plannerConfig.goal = goal;
        plannerWizardStep = 2; // Auto advance to step 2
        renderPlannerUI();
      });
    });

    // Diet visual choices (Quiz step 2)
    document.querySelectorAll('.diet-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const diet = btn.getAttribute('data-diet-val');
        plannerConfig.diet = diet;
        renderPlannerUI();
      });
    });

    // Allergy add tags
    const allergyInput = document.querySelector('#allergy-text-input');
    const addAllergyBtn = document.querySelector('#add-allergy-btn');
    if (allergyInput) {
      const triggerAddAllergy = () => {
        const val = allergyInput.value.trim().toLowerCase();
        if (val && !plannerConfig.allergies.includes(val)) {
          plannerConfig.allergies.push(val);
          allergyInput.value = '';
          renderPlannerUI();
          const freshInput = document.querySelector('#allergy-text-input');
          if (freshInput) freshInput.focus();
        }
      };
      allergyInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          triggerAddAllergy();
        }
      });
      if (addAllergyBtn) {
        addAllergyBtn.addEventListener('click', (e) => {
          e.preventDefault();
          triggerAddAllergy();
        });
      }
    }

    // Allergy remove tag button
    document.querySelectorAll('[data-remove-allergy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const allergy = btn.getAttribute('data-remove-allergy');
        plannerConfig.allergies = plannerConfig.allergies.filter(a => a !== allergy);
        renderPlannerUI();
      });
    });

    // Meals choice buttons (Quiz step 3)
    document.querySelectorAll('.meal-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        plannerConfig.meals = btn.getAttribute('data-meals-val');
        renderPlannerUI();
      });
    });

    // Budget slider inputs (live update)
    const budgetSlider = document.querySelector('#planner-budget-slider');
    if (budgetSlider) {
      budgetSlider.addEventListener('input', (e) => {
        plannerConfig.budget = parseInt(e.target.value);
        const displayVal = document.querySelector('#budget-val-num');
        if (displayVal) displayVal.textContent = `$${plannerConfig.budget}`;
      });
      budgetSlider.addEventListener('change', (e) => {
        plannerConfig.budget = parseInt(e.target.value);
        renderPlannerUI();
      });
    }

    // Categories visual choices (Quiz step 4)
    document.querySelectorAll('.category-choice-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.getAttribute('data-cat-val');
        if (plannerConfig.categories.includes(cat)) {
          plannerConfig.categories = plannerConfig.categories.filter(c => c !== cat);
        } else {
          plannerConfig.categories.push(cat);
        }
        renderPlannerUI();
      });
    });

    // Submit planner trigger scan
    const submitBtn = document.querySelector('#planner-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        // Collect quick setup fields if not in quiz mode
        if (!plannerIsQuizMode) {
          const quickGoal = document.querySelector('#planner-goal');
          const quickDiet = document.querySelector('#planner-diet');
          const quickMeals = document.querySelector('#planner-meals');
          if (quickGoal) plannerConfig.goal = quickGoal.value;
          if (quickDiet) plannerConfig.diet = quickDiet.value;
          if (quickMeals) plannerConfig.meals = quickMeals.value;
        }

        // Trigger Holographic Sourcing Scanner Simulation
        plannerIsScanning = true;
        renderPlannerUI();

        // Telemetry logs simulation updates
        const logs = [
          'Connecting to cooperative farm registries...',
          'Querying Sunroot & Green Valley soil indexes...',
          'Analyzing crop nutrient levels & pesticides...',
          'Sourcing organic macro-nutrition profiles...',
          'Optimizing carbon-neutral transport routes...',
          'Weekly calendar schedule compiled successfully.'
        ];

        let logIdx = 0;
        const terminal = document.querySelector('#scanner-terminal-log');
        if (terminal) {
          terminal.innerHTML = `<div style="color:var(--color-sage); font-weight:bold;">[SYS] Initializing Sourcing Scanning sequence...</div>`;
          const logInterval = setInterval(() => {
            if (logIdx < logs.length && terminal) {
              terminal.innerHTML += `<div>[${(0.1 + logIdx*0.3).toFixed(1)}s] ${logs[logIdx]}</div>`;
              terminal.scrollTop = terminal.scrollHeight;
              logIdx++;
            } else {
              clearInterval(logInterval);
            }
          }, 280);
        }

        setTimeout(() => {
          plannerIsScanning = false;
          compileNewPlan();
          renderPlannerUI();
        }, 1800);
      });
    }

    // Calendar Day Tab click
    document.querySelectorAll('.calendar-day-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const index = parseInt(tab.getAttribute('data-day-index'));
        plannerConfig.activeDayIndex = index;
        renderPlannerUI();
      });
    });

    // Individual product add to basket
    document.querySelectorAll('[data-add-meal-product-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pId = parseInt(btn.getAttribute('data-add-meal-product-id'));
        const product = PRODUCTS.find(p => p.id === pId);
        if (product) {
          addToBasket(product);
          btn.textContent = 'Added ✔';
          btn.classList.add('added');
        }
      });
    });

    // Add all suggestions to basket
    const addAllBtn = document.querySelector('#add-all-suggest-btn');
    if (addAllBtn && plannerGeneratedPlan) {
      addAllBtn.addEventListener('click', () => {
        const allProds = [];
        plannerGeneratedPlan.days.forEach(d => {
          allProds.push(d.meals.breakfast.product);
          allProds.push(d.meals.lunch.product);
          allProds.push(d.meals.dinner.product);
          allProds.push(d.meals.snack.product);
        });

        // Add unique products to basket
        const uniqueProds = Array.from(new Set(allProds.map(p => p.id))).map(id => allProds.find(p => p.id === id));
        uniqueProds.forEach(p => addToBasket(p));
        
        addAllBtn.textContent = 'All Items Sourced ✔';
        addAllBtn.disabled = true;
        
        // Re-render UI to show added states
        renderPlannerUI();
      });
    }

    // Export plan checklist
    const exportBtn = document.querySelector('#export-plan-btn');
    if (exportBtn && plannerGeneratedPlan) {
      exportBtn.addEventListener('click', () => {
        const allProds = [];
        plannerGeneratedPlan.days.forEach(d => {
          allProds.push(d.meals.breakfast.product);
          allProds.push(d.meals.lunch.product);
          allProds.push(d.meals.dinner.product);
          allProds.push(d.meals.snack.product);
        });

        const uniqueProds = Array.from(new Set(allProds.map(p => p.id))).map(id => allProds.find(p => p.id === id));
        const checklistStr = uniqueProds.map(p => `- [ ] ${p.name} ($${p.price.toFixed(2)}) [${p.category}]`).join('\n');
        
        alert(`GreenBasket Weekly Prep Checklist:\n\nDiet Target: ${plannerConfig.diet.toUpperCase()}\nLifestyle Goal: ${plannerConfig.goal.toUpperCase()}\n\nSourced Grocery List:\n${checklistStr}\n\nAll items sourced directly from certified pesticide-free farms.`);
      });
    }

    // Reset planner
    const resetBtn = document.querySelector('#planner-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        plannerWizardStep = 1;
        plannerGeneratedPlan = null;
        plannerTuningLogs = [];
        renderPlannerUI();
      });
    }

    // Chat submit tuning console
    const tuningInput = document.querySelector('#tuning-chat-input');
    const tuningSendBtn = document.querySelector('#tuning-send-btn');
    if (tuningInput) {
      const triggerTuning = () => {
        const val = tuningInput.value.trim();
        if (val) {
          tuningInput.value = '';
          tunePlanWithAI(val);
        }
      };
      tuningInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          triggerTuning();
        }
      });
      if (tuningSendBtn) {
        tuningSendBtn.addEventListener('click', (e) => {
          e.preventDefault();
          triggerTuning();
        });
      }
    }
  };

  // Compile Meal Plan algorithm based on constraints
  window.compileNewPlan = function() {
    let candidates = PRODUCTS.filter(p => {
      if (p.category === 'Weekly Boxes') return false;
      // Diet constraints
      if (plannerConfig.diet === 'vegan' && p.diet !== 'vegan') return false;
      if (plannerConfig.diet === 'vegetarian' && p.diet !== 'vegan' && p.diet !== 'vegetarian') return false;
      if (plannerConfig.diet === 'gluten-free' && p.diet !== 'gluten-free') return false;
      if (plannerConfig.diet === 'high-protein' && p.diet !== 'high-protein') return false;

      // Allergy filter
      if (plannerConfig.allergies.length > 0) {
        const pText = (p.name + ' ' + p.desc).toLowerCase();
        for (let allergy of plannerConfig.allergies) {
          if (pText.includes(allergy.toLowerCase())) return false;
        }
      }
      return true;
    });

    if (candidates.length === 0) {
      candidates = PRODUCTS.filter(p => p.category !== 'Weekly Boxes');
    }

    const selectProduct = (pool, fallbackId, index) => {
      if (pool.length > 0) {
        return pool[index % pool.length];
      }
      return PRODUCTS.find(p => p.id === fallbackId) || PRODUCTS[0];
    };

    // Filter pools
    const breakfastPool = candidates.filter(p => p.category === 'Dairy Alternatives' || p.category === 'Fresh Produce' || p.name.includes('Oats') || p.name.includes('Honey'));
    const lunchPool = candidates.filter(p => p.category === 'Fresh Produce' || p.category === 'Meal Kits' || p.category === 'Organic Pantry');
    const dinnerPool = candidates.filter(p => p.category === 'Meal Kits' || p.category === 'Organic Pantry');
    const snackPool = candidates.filter(p => p.category === 'Healthy Snacks' || p.category === 'Fresh Produce');

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const generatedDays = daysOfWeek.map((day, dIdx) => {
      const bProd = selectProduct(breakfastPool, 12, dIdx); 
      const bTitle = dIdx % 2 === 0 ? 'Organic Power Breakfast Bowl' : 'Clean Sourced Morning Energy';
      const bDesc = `Wholesome start to your day featuring ${bProd.name} served fresh with organic ingredients.`;
      const bCals = plannerConfig.goal === 'weight-loss' ? 380 : (plannerConfig.goal === 'fitness' ? 580 : 460);
      
      const lProd = selectProduct(lunchPool, 6, dIdx + 1); 
      const lTitle = dIdx % 2 === 0 ? 'Farm-Fresh Sourced Salad & Greens' : 'Cooperative Nourishing Lunch Bowl';
      const lDesc = `A light, crisp organic lunch centered around fresh yields of ${lProd.name}.`;
      const lCals = plannerConfig.goal === 'weight-loss' ? 450 : (plannerConfig.goal === 'fitness' ? 700 : 540);

      const dProd = selectProduct(dinnerPool, 28, dIdx + 2); 
      const dTitle = dIdx % 2 === 0 ? 'Warm Hearthside Organic Dinner' : 'Quick Prep Clean Dinner Plate';
      const dDesc = `Rich, pesticide-free main course utilizing ${dProd.name} for satisfying satiety.`;
      const dCals = plannerConfig.goal === 'weight-loss' ? 520 : (plannerConfig.goal === 'fitness' ? 850 : 620);

      const sProd = selectProduct(snackPool, 22, dIdx + 3); 
      const sTitle = 'Rejuvenating Midday Snack';
      const sDesc = `Quick organic energy pick-me-up utilizing ${sProd.name}.`;
      const sCals = plannerConfig.goal === 'weight-loss' ? 150 : (plannerConfig.goal === 'fitness' ? 300 : 220);

      return {
        dayName: day,
        meals: {
          breakfast: { title: bTitle, desc: bDesc, calories: bCals, product: bProd },
          lunch: { title: lTitle, desc: lDesc, calories: lCals, product: lProd },
          dinner: { title: dTitle, desc: dDesc, calories: dCals, product: dProd },
          snack: { title: sTitle, desc: sDesc, calories: sCals, product: sProd }
        }
      };
    });

    // Calculate plan total cost (sum of unique products to represent weekly shopping list)
    const allProds = [];
    generatedDays.forEach(d => {
      allProds.push(d.meals.breakfast.product);
      allProds.push(d.meals.lunch.product);
      allProds.push(d.meals.dinner.product);
      allProds.push(d.meals.snack.product);
    });
    const uniqueProds = Array.from(new Set(allProds.map(p => p.id))).map(id => allProds.find(p => p.id === id));
    const totalCost = uniqueProds.reduce((sum, p) => sum + p.price, 0);

    // Calories avg calculation
    let calorieSum = 0;
    generatedDays.forEach(d => {
      calorieSum += d.meals.breakfast.calories;
      calorieSum += d.meals.lunch.calories;
      calorieSum += d.meals.dinner.calories;
      calorieSum += d.meals.snack.calories;
    });
    const avgCalories = Math.round(calorieSum / 7);

    // Carbon offset metric
    const carbonSaved = uniqueProds.length * 0.22; // 0.22 kg CO2 saved per local organic choice

    plannerGeneratedPlan = {
      days: generatedDays,
      totalCost: totalCost,
      avgCalories: avgCalories,
      carbonSaved: carbonSaved
    };
  };

  // Tune plan with text queries
  window.tunePlanWithAI = function(text) {
    const query = text.toLowerCase();
    let textResponse = '';
    
    if (query.includes('vegan')) {
      plannerConfig.diet = 'vegan';
      textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';
    } else if (query.includes('vegetarian')) {
      plannerConfig.diet = 'vegetarian';
      textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';
    } else if (query.includes('gluten')) {
      plannerConfig.diet = 'gluten-free';
      textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';
    } else if (query.includes('protein') || query.includes('fitness')) {
      plannerConfig.goal = 'fitness';
      textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';
    } else if (query.includes('weight') || query.includes('diet')) {
      plannerConfig.goal = 'weight-loss';
      textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';
    } else if (query.includes('honey')) {
      if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');
      textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';
    } else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {
      if (!plannerConfig.allergies.includes('nuts')) {
        plannerConfig.allergies.push('nuts');
        plannerConfig.allergies.push('almond');
      }
      textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';
    } else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {
      plannerConfig.budget = 35;
      textResponse = 'Optimizing for budget friendly options under $40...';
    } else {
      textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;
    }

    plannerIsScanning = true;
    renderPlannerUI();
    
    setTimeout(() => {
      plannerIsScanning = false;
      compileNewPlan();
      plannerTuningLogs.push({ sender: 'user', text: text });
      plannerTuningLogs.push({ sender: 'ai', text: textResponse });
      renderPlannerUI();
      
      const chatLogs = document.querySelector('#tuning-chat-messages');
      if (chatLogs) {
        chatLogs.scrollTop = chatLogs.scrollHeight;
      }
    }, 700);
  };

  // --- 3D OPERATIONS CONSOLE INTERACTIVE BEHAVIORS ---

  // 1. Dual-Tab Panel Switcher
  const tabBtnMsg = document.querySelector('#tab-btn-message');
  const tabBtnCall = document.querySelector('#tab-btn-callback');
  const paneMsg = document.querySelector('#pane-message');
  const paneCall = document.querySelector('#pane-callback');

  if (tabBtnMsg && tabBtnCall && paneMsg && paneCall) {
    tabBtnMsg.addEventListener('click', () => {
      tabBtnMsg.classList.add('active');
      tabBtnCall.classList.remove('active');
      paneMsg.classList.add('active');
      paneCall.classList.remove('active');
    });

    tabBtnCall.addEventListener('click', () => {
      tabBtnCall.classList.add('active');
      tabBtnMsg.classList.remove('active');
      paneCall.classList.add('active');
      paneMsg.classList.remove('active');
    });
  }

  // 2. 3D Card Parallax Tilt Controller
  const tiltCard1 = document.querySelector('#contact-form-3d-wrapper .console-card-glass');
  const tiltCard2 = document.querySelector('#holo-chatbot-3d-wrapper .console-card-glass');

  [tiltCard1, tiltCard2].forEach(card => {
    if (!card) return;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // mouse x within card
      const y = e.clientY - rect.top;  // mouse y within card
      
      // Calculate rotation offset (-12deg to +12deg)
      const rx = ((y / rect.height) - 0.5) * -16;
      const ry = ((x / rect.width) - 0.5) * 16;
      
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(15px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // 3. Holographic Chatbot Engine (Typed Custom Queries & Presets)
  const chatInput = document.querySelector('#holo-chat-input');
  const chatSubmitBtn = document.querySelector('#holo-chat-submit-btn');
  const messagesArea = document.querySelector('#chatbot-messages');

  function handleChatbotMessage(userInputText) {
    if (!userInputText.trim()) return;
    
    // Append User message bubble
    messagesArea.innerHTML += `
      <div class="chat-bubble-hologram chat-bubble-hologram-user">
        ${userInputText}
      </div>
    `;
    messagesArea.scrollTop = messagesArea.scrollHeight;

    // Append Typing dots bubble
    const typingId = `chat-typing-${Date.now()}`;
    messagesArea.innerHTML += `
      <div class="chat-bubble-hologram chat-bubble-hologram-ai typing-bubble" id="${typingId}" style="display: flex; align-items: center; gap: 4px;">
        <div class="typing-dots"><span></span><span></span><span></span></div>
      </div>
    `;
    messagesArea.scrollTop = messagesArea.scrollHeight;

    // Process Response after brief mock latency
    setTimeout(() => {
      const typingBubble = document.getElementById(typingId);
      if (typingBubble) typingBubble.remove();

      const query = userInputText.toLowerCase();
      let aiAns = '';

      if (query.includes('deliver') || query.includes('where') || query.includes('zone') || query.includes('suburb')) {
        aiAns = 'We deliver Monday through Saturday, from 7AM to 7PM, covering all greater central districts and select cooperative farm suburbs. Enter your zip code at checkout to verify your location.';
      } else if (query.includes('cancel') || query.includes('pause') || query.includes('weekly') || query.includes('subscription')) {
        aiAns = 'You can pause, edit, or cancel your weekly organic box subscription at any time directly through your user dashboard dashboard, free of charge. Ensure changes are committed 48 hours prior to delivery.';
      } else if (query.includes('organic') || query.includes('certified') || query.includes('usda') || query.includes('claim') || query.includes('pesticide')) {
        aiAns = 'Yes, all products from our farm partners are 100% certified organic. Soil testing and agronomist registries are listed clearly on each product detail page.';
      } else if (query.includes('fresh') || query.includes('freshness') || query.includes('guarantee') || query.includes('crisp')) {
        aiAns = 'Our fresh food guarantee ensures that if any vegetable, fruit, or dairy choice does not arrive fresh, contact us within 24 hours for a full store refund or immediate replacement, no questions asked.';
      } else if (query.includes('ai') || query.includes('planner') || query.includes('diet') || query.includes('suggestion')) {
        aiAns = 'Our AI Meal Planner helps healthy eating feel simple by calculating macro metrics and suggesting local organic items. AI suggestions are for lifestyle guidance only; consult a professional for severe allergy needs.';
      } else if (query.includes('return') || query.includes('refund') || query.includes('policy')) {
        aiAns = 'If you are unsatisfied with any product freshness, contact support within 24 hours of delivery. We will issue a full replacement or refund to your store credit, no questions asked.';
      } else if (query.includes('pay') || query.includes('secure') || query.includes('card') || query.includes('payment')) {
        aiAns = 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.';
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('greetings')) {
        aiAns = 'Hello! I am the automated node of the GreenBasket Operations Center. How can I help you choose healthy food choices or review certificates today?';
      } else {
        aiAns = 'Query registered. Analyzing cooperative sourcing databanks... For general reference, all GreenBasket items are certified organic, and support tickets can be printed on the Communications Terminal to the left.';
      }

      messagesArea.innerHTML += `
        <div class="chat-bubble-hologram chat-bubble-hologram-ai">
          ${aiAns}
        </div>
      `;
      messagesArea.scrollTop = messagesArea.scrollHeight;
    }, 750);
  }

  // Bind custom input text triggers
  if (chatInput && chatSubmitBtn) {
    chatSubmitBtn.addEventListener('click', () => {
      const txt = chatInput.value;
      chatInput.value = '';
      handleChatbotMessage(txt);
    });

    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const txt = chatInput.value;
        chatInput.value = '';
        handleChatbotMessage(txt);
      }
    });
  }

  // Bind quick preset chips
  document.querySelectorAll('[data-chat-q]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qType = btn.getAttribute('data-chat-q');
      let userQ = '';

      if (qType === 'delivery') {
        userQ = 'What are your delivery areas?';
      } else if (qType === 'organic') {
        userQ = 'Are your products certified organic?';
      } else if (qType === 'freshness') {
        userQ = 'What is your freshness guarantee?';
      } else if (qType === 'ai') {
        userQ = 'Does the AI planner provide medical advice?';
      } else {
        userQ = qType;
      }
      handleChatbotMessage(userQ);
    });
  });

  // 4. Contact Form submit (Send Message)
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.querySelector('#contact-name').value;
      const topic = document.querySelector('#contact-topic').value;
      const successArea = document.querySelector('#contact-success-area');
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Dispatching Signals...';

      setTimeout(() => {
        const refId = `GB-MSG-${Math.floor(100000 + Math.random() * 900000)}`;
        successArea.innerHTML = `
          <div class="success-msg" style="border-left-color: var(--color-secondary); background: rgba(167, 200, 160, 0.15); color: #fff; padding: 12px; border-radius: 8px;">
            <strong>Transmission Confirmed!</strong> Thank you, ${name}. Your message regarding "${topic}" was successfully securely dispatched to agricultural coordinators. <br>
            <span style="font-size: 0.72rem; opacity: 0.85;">Tracking Reference: ${refId} (Est. response inside 24 hours)</span>
          </div>
        `;
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Dispatch Message';
        contactForm.reset();
        setTimeout(() => { successArea.innerHTML = ''; }, 10000);
      }, 900);
    });
  }

  // 5. Callback & Support Ticket generator (Receipt Printing)
  const callbackForm = document.querySelector('#ops-callback-form');
  const ticketArea = document.querySelector('#callback-ticket-area');
  const inputContainer = document.querySelector('#callback-input-form-container');

  if (callbackForm && ticketArea && inputContainer) {
    callbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.querySelector('#callback-phone').value;
      const topic = document.querySelector('#callback-topic').value;
      const slot = document.querySelector('#callback-slot').value;
      
      const ticketId = `GB-TCK-${Math.floor(1000 + Math.random() * 9000)}`;
      const estWait = slot === 'Immediate' ? '1 Min 45s' : slot;

      // Hide form panel and print physical 3D receipt ticket
      inputContainer.style.display = 'none';
      ticketArea.style.display = 'flex';

      ticketArea.innerHTML = `
        <div class="support-ticket-receipt">
          <div class="receipt-header-ticket">
            <h4>GREENBASKET INC.</h4>
            <p style="font-size: 0.65rem; margin: 0; color: #667267;">COOPERATIVE ASSISTANCE REGISTRY</p>
          </div>
          <div class="receipt-row-ticket">
            <span>TICKET ID:</span>
            <strong>${ticketId}</strong>
          </div>
          <div class="receipt-row-ticket">
            <span>PHONE NO:</span>
            <strong>${phone}</strong>
          </div>
          <div class="receipt-row-ticket">
            <span>PRIORITY:</span>
            <strong style="text-transform: uppercase;">${topic}</strong>
          </div>
          <div class="receipt-row-ticket">
            <span>EST WAIT:</span>
            <strong style="color: var(--color-accent-brown);">${estWait}</strong>
          </div>
          <div class="receipt-row-ticket">
            <span>STAMP:</span>
            <strong>${new Date().toLocaleTimeString()}</strong>
          </div>
          <div class="receipt-bar-ticket"></div>
          
          <div class="receipt-stopwatch" id="ticking-stopwatch-element">
            ⏱️ T-MINUS: <span id="queue-tminus">105s</span>
          </div>

          <div class="receipt-barcode"></div>
          <p style="font-size: 0.58rem; text-align: center; margin: 5px 0 0 0; color: #667267;">Keep this terminal view open to preserve position in scheduling queue.</p>
          
          <button class="btn btn-secondary" id="ops-cancel-ticket-btn" style="width: 100%; margin-top: 15px; font-size: 0.72rem; padding: 6px 12px; border-radius: 6px;">
            Cancel Ticket & Reset
          </button>
        </div>
      `;

      // Start dynamic countdown timer
      let timeLeft = 105;
      const countdownInterval = setInterval(() => {
        const timerText = document.getElementById('queue-tminus');
        if (!timerText) {
          clearInterval(countdownInterval);
          return;
        }
        timeLeft--;
        timerText.innerText = `${timeLeft}s`;
        if (timeLeft <= 0) {
          clearInterval(countdownInterval);
          const stopwatchElem = document.getElementById('ticking-stopwatch-element');
          if (stopwatchElem) {
            stopwatchElem.innerHTML = '📞 CALLING ACTIVE NOW...';
            stopwatchElem.style.backgroundColor = '#55efc4';
            stopwatchElem.style.color = '#000';
          }
        }
      }, 1000);

      // Attach cancel callback reset
      const cancelTicketBtn = document.getElementById('ops-cancel-ticket-btn');
      if (cancelTicketBtn) {
        cancelTicketBtn.addEventListener('click', () => {
          clearInterval(countdownInterval);
          ticketArea.style.display = 'none';
          ticketArea.innerHTML = '';
          inputContainer.style.display = 'block';
          callbackForm.reset();
        });
      }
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

  // FAQ list physical folder deck initialization
  const faqList = document.querySelector('#faq-accordion-list');
  if (faqList) {
    faqList.innerHTML = FAQS.map((faq, index) => `
      <div class="physical-faq-folder scroll-reveal" id="faq-folder-${index}">
        <button class="folder-tab-header" data-faq-index="${index}">
          <span>${faq.q}</span>
          <span class="folder-status-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </button>
        <div class="folder-details-pane">
          <p class="folder-body-text">${faq.a}</p>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.folder-tab-header').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const index = trigger.getAttribute('data-faq-index');
        const folder = document.querySelector(`#faq-folder-${index}`);
        const isOpen = folder.classList.contains('open');
        
        document.querySelectorAll('.physical-faq-folder').forEach(f => f.classList.remove('open'));
        if (!isOpen) {
          folder.classList.add('open');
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

  // Clear Basket & Checkout are bound dynamically in renderBasketList()


  // Clear Basket & Checkout are bound dynamically in renderBasketList()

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
  // --- LOGIN & AUTHENTICATION LISTENERS ---
  
  // Audio Synth Engine
  let loginAudioCtx = null;
  function playLoginSynthSound(type) {
    try {
      if (!loginAudioCtx) {
        loginAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (loginAudioCtx.state === 'suspended') {
        loginAudioCtx.resume();
      }
      const osc = loginAudioCtx.createOscillator();
      const gain = loginAudioCtx.createGain();
      osc.connect(gain);
      gain.connect(loginAudioCtx.destination);
      const now = loginAudioCtx.currentTime;

      if (type === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.1);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'swipe') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.07); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.14); // G5
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.setValueAtTime(110, now + 0.12);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      }
    } catch (e) {
      console.warn("Auth Audio Synth error: ", e);
    }
  }

  // Toast Utility
  function showToast(message, type = 'success') {
    const toast = document.getElementById('login-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `login-toast visible ${type}`;
    setTimeout(() => {
      toast.classList.remove('visible');
    }, 4000);
  }

  // Open login modal
  function openLoginModal(tabName = 'signin') {
    const modal = document.getElementById('login-modal');
    if (!modal) return;
    modal.classList.add('open');
    playLoginSynthSound('swipe');
    switchLoginTab(tabName);
  }

  // Close login modal
  function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    if (!modal) return;
    modal.classList.remove('open');
    playLoginSynthSound('swipe');
    
    // Clear forms and error banners
    document.getElementById('signin-error-banner').style.display = 'none';
    document.getElementById('signup-error-banner').style.display = 'none';
    document.getElementById('forgot-error-banner').style.display = 'none';
    document.getElementById('signin-form').reset();
    document.getElementById('signup-form').reset();
    document.getElementById('forgot-form').reset();
    
    // Reset strength vine
    const strengthVine = document.getElementById('signup-password-strength-vine');
    const strengthText = document.getElementById('signup-password-strength-text');
    if (strengthVine && strengthText) {
      strengthVine.style.width = '0%';
      strengthVine.style.backgroundColor = 'var(--color-border)';
      strengthText.textContent = 'Safety rating: empty';
    }
  }

  // Card Flip / Rotation state switcher
  function switchLoginTab(tabName) {
    const card3d = document.getElementById('login-card-3d');
    if (!card3d) return;

    // Reset error states
    document.getElementById('signin-error-banner').style.display = 'none';
    document.getElementById('signup-error-banner').style.display = 'none';
    document.getElementById('forgot-error-banner').style.display = 'none';

    if (tabName === 'signin') {
      card3d.className = 'login-card-3d';
      playLoginSynthSound('swipe');
    } else if (tabName === 'signup') {
      card3d.className = 'login-card-3d flipped-signup';
      playLoginSynthSound('swipe');
    } else if (tabName === 'forgot') {
      card3d.className = 'login-card-3d flipped-forgot';
      playLoginSynthSound('swipe');
    }
  }

  // 3D Gyroscope/Mouse hover tilt listeners
  const loginModal = document.getElementById('login-modal');
  const card3d = document.getElementById('login-card-3d');
  if (loginModal && card3d) {
    loginModal.addEventListener('mousemove', (e) => {
      const rect = card3d.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;
      
      const dx = e.clientX - cardCenterX;
      const dy = e.clientY - cardCenterY;
      
      // Compute tilt angles (max 18deg)
      const tiltY = ((dx / (window.innerWidth / 2)) * 18).toFixed(2);
      const tiltX = (-(dy / (window.innerHeight / 2)) * 18).toFixed(2);

      card3d.style.setProperty('--tilt-x', `${tiltX}deg`);
      card3d.style.setProperty('--tilt-y', `${tiltY}deg`);
    });

    loginModal.addEventListener('mouseleave', () => {
      card3d.style.setProperty('--tilt-x', '0deg');
      card3d.style.setProperty('--tilt-y', '0deg');
    });

    // Touch support for mobile tilting
    loginModal.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = card3d.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        
        const dx = touch.clientX - cardCenterX;
        const dy = touch.clientY - cardCenterY;
        
        const tiltY = ((dx / (window.innerWidth / 2)) * 12).toFixed(2);
        const tiltX = (-(dy / (window.innerHeight / 2)) * 12).toFixed(2);

        card3d.style.setProperty('--tilt-x', `${tiltX}deg`);
        card3d.style.setProperty('--tilt-y', `${tiltY}deg`);
      }
    }, { passive: true });

    loginModal.addEventListener('touchend', () => {
      card3d.style.setProperty('--tilt-x', '0deg');
      card3d.style.setProperty('--tilt-y', '0deg');
    });
  }

  // Close triggers
  const loginModalClose = document.getElementById('login-modal-close');
  if (loginModalClose) {
    loginModalClose.addEventListener('click', closeLoginModal);
  }

  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal || e.target.classList.contains('login-3d-scene')) {
        closeLoginModal();
      }
    });
  }

  // Toggle tab / flip links
  const goToSignup = document.getElementById('go-to-signup');
  if (goToSignup) {
    goToSignup.addEventListener('click', () => switchLoginTab('signup'));
  }

  const goToSignin = document.getElementById('go-to-signin');
  if (goToSignin) {
    goToSignin.addEventListener('click', () => switchLoginTab('signin'));
  }

  const forgotPasswordLink = document.getElementById('forgot-password-link');
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', () => switchLoginTab('forgot'));
  }

  const forgotBackBtn = document.getElementById('forgot-back-btn-3d');
  if (forgotBackBtn) {
    forgotBackBtn.addEventListener('click', () => switchLoginTab('signin'));
  }

  // Password visibility toggle click
  document.querySelectorAll('.password-toggle-btn-3d').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (input) {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        const svg = btn.querySelector('svg');
        if (svg) {
          if (type === 'text') {
            svg.style.color = 'var(--color-primary)';
            btn.style.color = 'var(--color-primary)';
          } else {
            svg.style.color = 'var(--color-text-muted)';
            btn.style.color = 'var(--color-text-muted)';
          }
        }
        playLoginSynthSound('pop');
      }
    });
  });

  // Password safety rating validator
  const signupPasswordInput = document.getElementById('signup-password');
  const strengthVine = document.getElementById('signup-password-strength-vine');
  const strengthText = document.getElementById('signup-password-strength-text');
  if (signupPasswordInput && strengthVine && strengthText) {
    signupPasswordInput.addEventListener('input', () => {
      const val = signupPasswordInput.value;
      let score = 0;
      if (!val) {
        strengthVine.style.width = '0%';
        strengthVine.style.backgroundColor = 'var(--color-border)';
        strengthText.textContent = 'Safety rating: empty';
        return;
      }
      if (val.length >= 6) score += 1;
      if (val.length >= 10) score += 1;
      if (/[0-9]/.test(val)) score += 1;
      if (/[A-Z]/.test(val)) score += 1;
      if (/[^A-Za-z0-9]/.test(val)) score += 1;

      if (score <= 1) {
        strengthVine.style.width = '25%';
        strengthVine.style.backgroundColor = '#D65A31';
        strengthText.textContent = 'Safety rating: 🌱 Weak';
        strengthText.style.color = '#D65A31';
      } else if (score === 2 || score === 3) {
        strengthVine.style.width = '50%';
        strengthVine.style.backgroundColor = '#E5BA73';
        strengthText.textContent = 'Safety rating: 🌿 Fair';
        strengthText.style.color = '#E5BA73';
      } else if (score === 4) {
        strengthVine.style.width = '75%';
        strengthVine.style.backgroundColor = '#AACC91';
        strengthText.textContent = 'Safety rating: 🌳 Good';
        strengthText.style.color = '#7fa064';
      } else {
        strengthVine.style.width = '100%';
        strengthVine.style.backgroundColor = 'var(--color-primary)';
        strengthText.textContent = 'Safety rating: 🛡️ Strong';
        strengthText.style.color = 'var(--color-primary)';
      }
    });
  }

  // Header login button triggers
  const headerLoginBtn = document.getElementById('header-login-btn');
  if (headerLoginBtn) {
    headerLoginBtn.addEventListener('click', () => {
      openLoginModal('signin');
    });
  }

  const mobileLoginBtn = document.getElementById('mobile-login-btn');
  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => openLoginModal('signin'));
  }

  const restrictedLoginBtn = document.getElementById('restricted-login-btn');
  if (restrictedLoginBtn) {
    restrictedLoginBtn.addEventListener('click', () => openLoginModal('signin'));
  }

  // Dropdown toggle for logged-in profile
  const profileMenuBtn = document.querySelector('.profile-menu-btn');
  const profileDropdown = document.querySelector('.profile-dropdown');
  if (profileMenuBtn && profileDropdown) {
    profileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.style.display = profileDropdown.style.display === 'block' ? 'none' : 'block';
    });
    
    document.addEventListener('click', () => {
      profileDropdown.style.display = 'none';
    });
  }

  // Log Out handlers
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('greenbasket_user');
      currentUser = null;
      currentTab = 'home';
      showToast('Successfully logged out!');
      renderApp();
    });
  }

  const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
  if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener('click', () => {
      localStorage.removeItem('greenbasket_user');
      currentUser = null;
      currentTab = 'home';
      showToast('Successfully logged out!');
      renderApp();
    });
  }

  // Social log in triggers
  document.querySelectorAll('.social-btn-3d').forEach(btn => {
    btn.addEventListener('click', () => {
      const provider = btn.classList.contains('google-btn') ? 'Google' : 'Apple';
      const mockUser = {
        name: `${provider} Organic User`,
        email: `${provider.toLowerCase()}@greenbasket.com`,
        phone: '+1 (555) 987-6543',
        address: '789 Eco Boulevard',
        city: 'Greenwood',
        state: 'CA',
        zip: '95123',
        notes: 'Deliver to front porch'
      };

      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<div class="spinner-btn-3d" style="border-top-color: var(--color-primary); width: 14px; height: 14px;"></div> Connecting...`;
      btn.disabled = true;
      playLoginSynthSound('swipe');

      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.disabled = false;
        localStorage.setItem('greenbasket_user', JSON.stringify(mockUser));
        currentUser = mockUser;
        closeLoginModal();
        showToast(`Successfully logged in via ${provider}!`);
        currentTab = 'account';
        accountSubTab = 'overview';
        renderApp();
        playLoginSynthSound('chime');
      }, 1500);
    });
  });

  // Helper to trigger card shake animation on error
  function triggerCardErrorShake() {
    if (card3d) {
      card3d.classList.add('shake-error');
      playLoginSynthSound('error');
      setTimeout(() => {
        card3d.classList.remove('shake-error');
      }, 500);
    }
  }

  // Sign In submit
  const signinForm = document.getElementById('signin-form');
  if (signinForm) {
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('signin-email').value.trim();
      const password = document.getElementById('signin-password').value;
      const errorBanner = document.getElementById('signin-error-banner');
      const submitBtn = signinForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner-btn-3d');

      if (!errorBanner || !submitBtn) return;
      errorBanner.style.display = 'none';

      // Validation
      if (!email || !password) {
        errorBanner.textContent = '⚠️ Please fill out all fields.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      if (password.length < 8) {
        errorBanner.textContent = '⚠️ Invalid credentials. Check your inputs.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      // Show spinner
      if (btnText) btnText.style.display = 'none';
      if (spinner) spinner.style.display = 'inline-block';
      submitBtn.disabled = true;
      playLoginSynthSound('swipe');

      setTimeout(() => {
        // Mock check
        if (password === 'wrongpassword') {
          if (btnText) btnText.style.display = 'inline-block';
          if (spinner) spinner.style.display = 'none';
          submitBtn.disabled = false;
          errorBanner.textContent = '⚠️ Incorrect password. Please try again.';
          errorBanner.style.display = 'block';
          triggerCardErrorShake();
          return;
        }

        const mockUser = {
          name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
          email: email,
          phone: '+1 (555) 123-4567',
          address: '456 Organic Way',
          city: 'Eco Valley',
          state: 'CA',
          zip: '94010',
          notes: 'Deliver to front porch'
        };

        localStorage.setItem('greenbasket_user', JSON.stringify(mockUser));
        currentUser = mockUser;
        
        // Cleanup submit state before close
        if (btnText) btnText.style.display = 'inline-block';
        if (spinner) spinner.style.display = 'none';
        submitBtn.disabled = false;

        closeLoginModal();
        showToast(`Welcome back, ${currentUser.name}!`);
        currentTab = 'account';
        accountSubTab = 'overview';
        renderApp();
        playLoginSynthSound('chime');
      }, 1500);
    });
  }

  // Create Account submit
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const agree = document.getElementById('signup-agree').checked;
      const errorBanner = document.getElementById('signup-error-banner');
      const submitBtn = signupForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner-btn-3d');

      if (!errorBanner || !submitBtn) return;
      errorBanner.style.display = 'none';

      if (!name || !email || !password) {
        errorBanner.textContent = '⚠️ Please fill out all fields.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      if (password.length < 8) {
        errorBanner.textContent = '⚠️ Password must be at least 8 characters.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      if (!agree) {
        errorBanner.textContent = '⚠️ You must agree to the Terms of Service and Privacy Policy.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      if (btnText) btnText.style.display = 'none';
      if (spinner) spinner.style.display = 'inline-block';
      submitBtn.disabled = true;
      playLoginSynthSound('swipe');

      setTimeout(() => {
        const mockUser = {
          name: name,
          email: email,
          phone: '',
          address: '',
          city: '',
          state: '',
          zip: '',
          notes: ''
        };

        localStorage.setItem('greenbasket_user', JSON.stringify(mockUser));
        currentUser = mockUser;
        
        if (btnText) btnText.style.display = 'inline-block';
        if (spinner) spinner.style.display = 'none';
        submitBtn.disabled = false;

        closeLoginModal();
        showToast(`Account successfully created! Welcome, ${currentUser.name}!`);
        currentTab = 'account';
        accountSubTab = 'overview';
        renderApp();
        playLoginSynthSound('chime');
      }, 1500);
    });
  }

  // Forgot password submit
  const forgotForm = document.getElementById('forgot-form');
  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('forgot-email').value.trim();
      const errorBanner = document.getElementById('forgot-error-banner');
      const submitBtn = forgotForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner-btn-3d');

      if (!errorBanner || !submitBtn) return;
      errorBanner.style.display = 'none';

      if (!email) {
        errorBanner.textContent = '⚠️ Please input a valid email address.';
        errorBanner.style.display = 'block';
        triggerCardErrorShake();
        return;
      }

      if (btnText) btnText.style.display = 'none';
      if (spinner) spinner.style.display = 'inline-block';
      submitBtn.disabled = true;
      playLoginSynthSound('swipe');

      setTimeout(() => {
        if (btnText) btnText.style.display = 'inline-block';
        if (spinner) spinner.style.display = 'none';
        submitBtn.disabled = false;
        
        showToast(`Secure link dispatched to ${email}!`);
        switchLoginTab('signin');
        playLoginSynthSound('chime');
      }, 1500);
    });
  }

  // --- ACCOUNT DASHBOARD PANEL LISTENERS ---
  
  // Tab navigation switching
  document.querySelectorAll('.account-menu-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const subtab = btn.getAttribute('data-subtab');
      accountSubTab = subtab;
      renderApp();
    });
  });

  // Edit Profile Form Submit
  const profileEditForm = document.getElementById('profile-edit-form');
  if (profileEditForm) {
    profileEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('edit-name').value.trim();
      const email = document.getElementById('edit-email').value.trim();
      const phone = document.getElementById('edit-phone').value.trim();
      const password = document.getElementById('edit-password').value;
      const submitBtn = profileEditForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner-btn');

      if (!submitBtn) return;
      // Loader
      if (btnText) btnText.style.display = 'none';
      if (spinner) spinner.style.display = 'inline-block';
      submitBtn.disabled = true;

      setTimeout(() => {
        currentUser.name = name;
        currentUser.email = email;
        currentUser.phone = phone;
        if (password) currentUser.password = password;

        localStorage.setItem('greenbasket_user', JSON.stringify(currentUser));
        showToast('Profile settings updated successfully!');
        renderApp();
      }, 800);
    });
  }

  // Edit Address Form Submit
  const addressEditForm = document.getElementById('address-edit-form');
  if (addressEditForm) {
    addressEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const street = document.getElementById('edit-street').value.trim();
      const suite = document.getElementById('edit-suite').value.trim();
      const city = document.getElementById('edit-city').value.trim();
      const state = document.getElementById('edit-state').value.trim();
      const zip = document.getElementById('edit-zip').value.trim();
      const notes = document.getElementById('edit-notes').value.trim();
      const submitBtn = addressEditForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const spinner = submitBtn.querySelector('.spinner-btn');

      if (!submitBtn) return;
      // Loader
      if (btnText) btnText.style.display = 'none';
      if (spinner) spinner.style.display = 'inline-block';
      submitBtn.disabled = true;

      setTimeout(() => {
        currentUser.address = street;
        currentUser.suite = suite;
        currentUser.city = city;
        currentUser.state = state;
        currentUser.zip = zip;
        currentUser.notes = notes;

        localStorage.setItem('greenbasket_user', JSON.stringify(currentUser));
        showToast('Shipping address saved!');
        renderApp();
      }, 800);
    });
  }

  // Pause / Resume Subscription from Dashboard
  const pauseSubBtn = document.getElementById('dash-pause-sub-btn');
  if (pauseSubBtn) {
    pauseSubBtn.addEventListener('click', () => {
      if (activeSubscription) {
        if (activeSubscription.status === 'active') {
          activeSubscription.status = 'paused';
          showToast('Weekly subscription box paused.');
        } else {
          activeSubscription.status = 'active';
          showToast('Weekly subscription box resumed!');
        }
        renderApp();
      }
    });
  }

  // Cancel Subscription from Dashboard
  const cancelSubBtn = document.getElementById('dash-cancel-sub-btn');
  if (cancelSubBtn) {
    cancelSubBtn.addEventListener('click', () => {
      if (confirm("Are you sure you want to cancel your weekly box subscription? This clears your whitelisted customization items.")) {
        activeSubscription = null;
        showToast('Weekly box subscription successfully cancelled.');
        renderApp();
      }
    });
  }

  // Change Frequency
  const changeFreqBtn = document.getElementById('dash-change-freq-btn');
  if (changeFreqBtn) {
    changeFreqBtn.addEventListener('click', () => {
      if (activeSubscription) {
        const nextFreq = activeSubscription.frequency === 'weekly' ? 'biweekly' : activeSubscription.frequency === 'biweekly' ? 'monthly' : 'weekly';
        activeSubscription.frequency = nextFreq;
        showToast(`Delivery frequency updated to: Every ${nextFreq === 'weekly' ? 'Week' : nextFreq === 'biweekly' ? '2 Weeks' : 'Month'}`);
        renderApp();
      }
    });
  }

  // Redirect link buttons inside dashboard content
  document.querySelectorAll('.tab-pane-content [data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      currentTab = tab;
      
      // Update header navigation active states
      document.querySelectorAll('[data-tab]').forEach(nav => {
        if (nav.getAttribute('data-tab') === tab) {
          nav.classList.add('active');
        } else {
          nav.classList.remove('active');
        }
      });
      
      document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
      });
      const targetSec = document.querySelector(`#${tab}-page`);
      if (targetSec) targetSec.classList.add('active');
      
      if (tab === 'subscriptions') {
        if (!activeSubscription) {
          render3DBoxVisualizer();
        } else {
          renderActiveDashboard();
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Overview content pane shortcut
  document.querySelectorAll('.tab-pane-content [data-subtab]').forEach(btn => {
    btn.addEventListener('click', () => {
      accountSubTab = btn.getAttribute('data-subtab');
      renderApp();
    });
  });
}

// --- CONFIGURATOR UTILITY ---
function updateConfiguratorSummary() {
  const summaryEl = document.querySelector('#configurator-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <strong>Custom Plan Summary:</strong> Selected <strong>${subscriptionConfig.tier.toUpperCase()} Box</strong> (${subscriptionConfig.size} Size), delivered <strong>${subscriptionConfig.frequency}</strong> on <strong>${subscriptionConfig.day}s</strong>. Preferred Diet: <strong>${subscriptionConfig.diet}</strong>.
    `;
  }
  render3DBoxVisualizer();
}

// Cinematic 3D Box Simulator Engine
function render3DBoxVisualizer() {
  const glassContainer = document.getElementById('3d-glass-box-container');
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
    return !boxCustomizations.excludedIds.includes(mockId);
  });

  if (activePool.length === 0) activePool = ['📦'];

  // Add floating emojis inside 3D box with random 3D offsets
  for (let i = 0; i < Math.min(maxItems, activePool.length); i++) {
    const emoji = activePool[i % activePool.length];
    const el = document.createElement('div');
    el.className = 'glass-box-item';
    el.innerText = emoji;

    // Distribute randomly in 3D coordinate space
    const x = Math.floor(Math.random() * 80) - 40; // -40px to 40px
    const y = Math.floor(Math.random() * 80) - 40; 
    const z = Math.floor(Math.random() * 80) - 40;
    const rotateSpeed = 4 + Math.random() * 6; // 4s to 10s rotation
    const rotateDir = Math.random() > 0.5 ? 'alternate' : 'reverse';

    el.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
    el.style.animation = `float-drift ${rotateSpeed}s ease-in-out infinite ${rotateDir}`;
    glassContainer.appendChild(el);
  }

  // Populate Custom Sourcing Whitelist/Checklist HUD chips
  renderVisualizerWhitelistChips(rawPool);

  // Animate eco-meters and gauges
  updateVisualizerMetrics();
}

function renderVisualizerWhitelistChips(rawPool) {
  const chipsGrid = document.querySelector('#whitelist-chips-grid');
  if (!chipsGrid) return;

  const namesMap = {
    '🥦': 'Broccoli', '🥬': 'Spinach', '🍎': 'Apples', '🥕': 'Carrots', 
    '🍓': 'Strawberries', '🥑': 'Avocado', '🍅': 'Tomatoes', '🥒': 'Cucumber', 
    '🥚': 'Farm Eggs', '🥛': 'Oat Milk', '🍯': 'Honey', '🥥': 'Yogurt', 
    '🌽': 'Organic Corn', '🍊': 'Citrus Fruit', '🥜': 'Nuts Mix', '🍌': 'Bananas', 
    '🥭': 'Mango'
  };

  chipsGrid.innerHTML = rawPool.map((emoji, idx) => {
    const mockId = idx + 100;
    const isExcluded = boxCustomizations.excludedIds.includes(mockId);
    const label = namesMap[emoji] || 'Produce';
    
    return `
      <div class="whitelist-item-chip ${!isExcluded ? 'active' : ''}" data-whitelist-id="${mockId}">
        <span>${emoji}</span> ${label}
      </div>
    `;
  }).join('');

  // Register whitelist click listeners
  chipsGrid.querySelectorAll('.whitelist-item-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const mockId = parseInt(chip.getAttribute('data-whitelist-id'));
      const index = boxCustomizations.excludedIds.indexOf(mockId);
      
      if (index > -1) {
        // Remove from excluded
        boxCustomizations.excludedIds.splice(index, 1);
      } else {
        // Add to excluded
        boxCustomizations.excludedIds.push(mockId);
      }

      render3DBoxVisualizer();
    });
  });
}

function updateVisualizerMetrics() {
  // Eco score based on size and exclusions (less items = less package print, but larger boxes are more efficient)
  const baseScores = { student: 78, single: 84, family: 92, fitness: 88 };
  const baseScore = baseScores[subscriptionConfig.tier] || 85;
  const sizeOffsets = { Small: -4, Medium: 0, Large: 5 };
  const sizeOffset = sizeOffsets[subscriptionConfig.size] || 0;
  const exclusionOffset = boxCustomizations.excludedIds.length * -2; // exclusions decrease packing density efficiency

  const finalEcoScore = Math.max(50, Math.min(100, baseScore + sizeOffset + exclusionOffset));

  // Update ring SVG
  const circleVal = document.querySelector('#eco-impact-circle');
  if (circleVal) {
    // stroke-dasharray is 100. stroke-dashoffset = 100 - score
    circleVal.style.strokeDashoffset = 100 - finalEcoScore;
  }
  const scoreLbl = document.querySelector('#eco-score-lbl');
  if (scoreLbl) {
    scoreLbl.innerText = `${finalEcoScore}%`;
  }

  // Soil Biodiversity Meter
  const soilRatings = { vegan: 9.8, vegetarian: 9.4, 'gluten-free': 9.2, 'high-protein': 9.0 };
  const ratingBase = soilRatings[subscriptionConfig.diet] || 9.4;
  const itemExclusionsOffset = boxCustomizations.excludedIds.length * -0.15;
  const finalRating = Math.max(6.0, Math.min(10.0, ratingBase + itemExclusionsOffset)).toFixed(1);

  const soilLbl = document.querySelector('#telemetry-soil-lbl');
  if (soilLbl) {
    soilLbl.innerText = `${finalRating}/10`;
  }
  const soilGauge = document.querySelector('#telemetry-soil-gauge');
  if (soilGauge) {
    soilGauge.style.width = `${finalRating * 10}%`;
  }
}

// PREMIUM ACTIVE DASHBOARD GENERATORS
function renderActiveDashboard() {
  if (!activeSubscription) return;

  renderSourcedFarmers();
  renderUpcomingChecklist();
  startDashboardCountdown();
}

function renderUpcomingChecklist() {
  const checklistGrid = document.querySelector('#upcoming-checklist-grid');
  if (!checklistGrid) return;

  // Items derived from selected active diet
  const dietItems = {
    vegan: [
      { id: 101, name: 'Organic Heirloom Tomatoes', spec: 'Vine-Ripened (500g)', emoji: '🍅' },
      { id: 102, name: 'Organic Baby Spinach', spec: 'Pre-Washed Crisp (200g)', emoji: '🥬' },
      { id: 103, name: 'Organic Broccoli', spec: 'Fresh Florets (500g)', emoji: '🥦' },
      { id: 104, name: 'Organic Strawberries', spec: 'Pesticide-Free (400g)', emoji: '🍓' },
      { id: 105, name: 'Organic Almond Milk', spec: 'Unsweetened press (1L)', emoji: '🥛' },
      { id: 106, name: 'Dried Mango Slices', spec: 'Solar Dehydrated (150g)', emoji: '🥭' }
    ],
    vegetarian: [
      { id: 201, name: 'Raw Wildflower Honey', spec: 'Unfiltered organic (350g)', emoji: '🍯' },
      { id: 202, name: 'Coconut Yogurt Probiotic', spec: 'Rich plant-ferment (450g)', emoji: '🥥' },
      { id: 203, name: 'Organic Red Apples', spec: 'Sunroot Orchards (1kg)', emoji: '🍎' },
      { id: 204, name: 'Organic Baby Spinach', spec: 'Crisp green leaves (200g)', emoji: '🥬' },
      { id: 205, name: 'Organic Oat Milk', spec: 'Barista-grade smooth (1L)', emoji: '🥛' },
      { id: 206, name: 'Crispy Organic Granola', spec: 'Rolled Oats & Honey (400g)', emoji: '🌾' }
    ],
    'gluten-free': [
      { id: 301, name: 'Organic Red Apples', spec: 'Sunroot Orchards (1kg)', emoji: '🍎' },
      { id: 302, name: 'Organic Cucumbers', spec: 'Hydrating fresh (3-pack)', emoji: '🥒' },
      { id: 303, name: 'Raw Wildflower Honey', spec: 'Pure unfiltered (350g)', emoji: '🍯' },
      { id: 304, name: 'Organic Mixed Nuts', spec: 'Cashew, Almond, Walnut (250g)', emoji: '🥜' },
      { id: 305, name: 'Mediterranean Salad Kit', spec: 'Quinoa & Veggie base', emoji: '🥗' },
      { id: 306, name: 'Organic Brown Rice', spec: 'Unpolished grain (1kg)', emoji: '🌾' }
    ],
    'high-protein': [
      { id: 401, name: 'Protein Energy Bites', spec: 'Date & Pea protein (6-pack)', emoji: '🥜' },
      { id: 402, name: 'Organic Green Lentils', spec: 'High-fiber staples (500g)', emoji: '🌾' },
      { id: 403, name: 'Organic Chickpeas', spec: 'Plump garbanzo seeds (400g)', emoji: '🍲' },
      { id: 404, name: 'Organic Broccoli', spec: 'Mineral dense florets (500g)', emoji: '🥦' },
      { id: 405, name: 'High-Protein Salad Kit', spec: 'Spinach & Hemp dressing', emoji: '🥗' },
      { id: 406, name: 'Coconut Yogurt Probiotic', spec: 'Creamy plant fats (450g)', emoji: '🥥' }
    ]
  };

  const activeDiet = activeSubscription.diet || 'vegetarian';
  const items = dietItems[activeDiet] || dietItems.vegetarian;

  checklistGrid.innerHTML = items.map(item => {
    const isExcluded = boxCustomizations.excludedIds.includes(item.id);
    return `
      <div class="upcoming-item-row ${isExcluded ? 'excluded' : ''}" id="checklist-item-${item.id}">
        <div class="upcoming-item-left">
          <div class="upcoming-item-avatar">${item.emoji}</div>
          <div>
            <div class="upcoming-item-name">${item.name}</div>
            <div class="upcoming-item-spec">${item.spec}</div>
          </div>
        </div>
        <div>
          <label class="cinematic-switch" aria-label="Toggle ${item.name}">
            <input type="checkbox" class="upcoming-toggle" data-item-id="${item.id}" ${!isExcluded ? 'checked' : ''}>
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>
    `;
  }).join('');

  // Attach toggle listeners
  checklistGrid.querySelectorAll('.upcoming-toggle').forEach(chk => {
    chk.addEventListener('change', () => {
      const itemId = parseInt(chk.getAttribute('data-item-id'));
      const row = document.querySelector(`#checklist-item-${itemId}`);
      const index = boxCustomizations.excludedIds.indexOf(itemId);

      if (chk.checked) {
        if (index > -1) boxCustomizations.excludedIds.splice(index, 1);
        if (row) row.classList.remove('excluded');
      } else {
        if (index === -1) boxCustomizations.excludedIds.push(itemId);
        if (row) row.classList.add('excluded');
      }
    });
  });
}

function renderSourcedFarmers() {
  const track = document.querySelector('#sourced-farmers-slider-track');
  if (!track) return;

  const mockFarmers = [
    { name: 'khalid khayr', role: 'GreenBasket Farm Partner', avatar: getProxyImageUrl('/khalid_khayr.jpg'), distance: '8.4 miles away' },
    { name: 'Hamzah BASHAR', role: 'Soils & Irrigation Auditor', avatar: getProxyImageUrl('/hamzah_bashar.jpg'), distance: '14.2 miles away' },
    { name: 'khalid khayr', role: 'Orchard & Apiary Coordinator', avatar: getProxyImageUrl('/khalid_khayr.jpg'), distance: '11.8 miles away' }
  ];

  track.innerHTML = mockFarmers.map(farmer => `
    <div class="sourced-farmer-card">
      <img src="${farmer.avatar}" class="sourced-farmer-avatar" alt="${farmer.name}">
      <div class="sourced-farmer-info">
        <h5>${farmer.name}</h5>
        <p style="font-weight: 700;">${farmer.role}</p>
        <p style="color: var(--color-primary);">${farmer.distance}</p>
      </div>
    </div>
  `).join('');
}

let countdownIntervalId = null;

function startDashboardCountdown() {
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
  }

  const daysEl = document.querySelector('#countdown-days');
  const hoursEl = document.querySelector('#countdown-hours');
  const minsEl = document.querySelector('#countdown-mins');
  const secsEl = document.querySelector('#countdown-secs');

  if (!daysEl) return;

  function updateClock() {
    if (!activeSubscription || activeSubscription.status === 'paused') {
      if (daysEl) daysEl.innerText = '--';
      if (hoursEl) hoursEl.innerText = '--';
      if (minsEl) minsEl.innerText = '--';
      if (secsEl) secsEl.innerText = '--';
      return;
    }

    const now = new Date();
    
    // Map target day choice
    const targetDays = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
    const targetDayIndex = targetDays[activeSubscription.day] !== undefined ? targetDays[activeSubscription.day] : 6;
    
    // Calculate days to next target day
    let daysDiff = targetDayIndex - now.getDay();
    if (daysDiff <= 0) daysDiff += 7; // deliver next week if past
    
    // Target delivery: next upcoming target day at 9:00 AM
    const nextDelivery = new Date();
    nextDelivery.setDate(now.getDate() + daysDiff);
    nextDelivery.setHours(9, 0, 0, 0);

    const msDiff = nextDelivery.getTime() - now.getTime();
    if (msDiff <= 0) {
      if (daysEl) daysEl.innerText = '00';
      if (hoursEl) hoursEl.innerText = '00';
      if (minsEl) minsEl.innerText = '00';
      if (secsEl) secsEl.innerText = '00';
      return;
    }

    const totalSecs = Math.floor(msDiff / 1000);
    const secs = totalSecs % 60;
    const totalMins = Math.floor(totalSecs / 60);
    const mins = totalMins % 60;
    const totalHours = Math.floor(totalMins / 60);
    const hours = totalHours % 24;
    const days = Math.floor(totalHours / 24);

    if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
    if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
    if (minsEl) minsEl.innerText = mins.toString().padStart(2, '0');
    if (secsEl) secsEl.innerText = secs.toString().padStart(2, '0');
  }

  updateClock();
  countdownIntervalId = setInterval(updateClock, 1000);
}

// Particle Arc Confetti Explosion to Basket
function triggerBasketConfetti(btn) {
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  const basketBtn = document.querySelector('.basket-btn');
  if (!basketBtn) return;
  const basketRect = basketBtn.getBoundingClientRect();
  const endX = basketRect.left + basketRect.width / 2;
  const endY = basketRect.top + basketRect.height / 2;

  const emojis = ['🥬', '🍎', '🥦', '🍓', '🥕', '🐝', '🍯'];

  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className = 'basket-confetti-particle';
    el.innerText = emojis[i % emojis.length];
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    document.body.appendChild(el);

    // Random trajectory details
    const peakY = Math.min(startY, endY) - 100 - Math.random() * 80;
    const delay = i * 60; // stagger

    setTimeout(() => {
      // Step-by-step arc path transition
      el.style.transition = 'all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      el.style.transform = `translate3d(${(endX - startX) * 0.4}px, ${peakY - startY}px, 0) scale(1.3) rotate(${180}deg)`;
      
      setTimeout(() => {
        el.style.transition = 'all 0.6s cubic-bezier(0.55, 0.085, 0.68, 0.53)';
        el.style.transform = `translate3d(${endX - startX}px, ${endY - startY}px, 0) scale(0.6) rotate(${360}deg)`;
        el.style.opacity = '0';
        
        setTimeout(() => {
          el.remove();
          if (i === 7) {
            triggerBadgeBounce();
          }
        }, 600);
      }, 900);
    }, delay);
  }
}

// Exit cancel confirmation modal portal
function triggerCancelModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-portal-overlay';
  overlay.innerHTML = `
    <div class="modal-portal-content">
      <h3 style="font-family: var(--font-headings); font-size: 1.5rem; color: var(--color-accent-brown); margin-bottom: var(--spacing-sm);">Are you sure you want to cancel?</h3>
      <p style="font-size: 0.88rem; color: var(--color-text-muted); line-height: 1.5; margin-bottom: var(--spacing-lg);">
        Canceling your weekly box will disconnect your direct organic sourcing stream, losing priority local farmer rates. You can pause delivery instead to skip weeks without subscription termination.
      </p>
      <div style="display: flex; gap: var(--spacing-md); justify-content: center;">
        <button class="btn btn-secondary" id="modal-pause-alternative" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px;">Pause Instead</button>
        <button class="btn btn-accent" id="modal-confirm-cancel" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px; background: var(--color-accent-brown); color: #fff;">Confirm Cancellation</button>
        <button class="btn btn-secondary" id="modal-close" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px; border-color: transparent;">Nevermind</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  document.querySelector('#modal-close').addEventListener('click', () => {
    overlay.remove();
  });

  document.querySelector('#modal-pause-alternative').addEventListener('click', () => {
    if (activeSubscription) {
      activeSubscription.status = 'paused';
    }
    overlay.remove();
    renderApp();
    renderActiveDashboard();
  });

  document.querySelector('#modal-confirm-cancel').addEventListener('click', () => {
    // Delete subscription
    activeSubscription = null;
    boxCustomizations.excludedIds = [];
    overlay.remove();
    
    // Smooth transition back to builder
    renderApp();
    render3DBoxVisualizer();
  });
}

// --- BASKET OPERATIONS ---
function addToBasket(item) {
  const existing = basket.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    basket.push({ 
      id: item.id,
      name: item.name,
      price: item.price,
      unit: item.unit || '1 unit',
      image: item.image || '',
      quantity: 1 
    });
  }
  updateBasketCount();
  triggerBadgeBounce();
  showBasketToast(item.name);
  
  const basketDrawer = document.querySelector('#basket-drawer');
  if (basketDrawer && basketDrawer.classList.contains('open')) {
    renderBasketList();
  }
}

function removeFromBasket(id) {
  basket = basket.filter(item => item.id != id && item.id !== id);
  updateBasketCount();
  renderBasketList();
}

function updateBasketCount() {
  const totalQty = basket.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.basket-badge').forEach(badge => {
    badge.textContent = totalQty;
  });
}

function triggerBadgeBounce() {
  document.querySelectorAll('.basket-btn').forEach(btn => {
    const badge = btn.querySelector('.basket-badge');
    if (badge) {
      badge.classList.remove('bounce');
      void badge.offsetWidth; // Force reflow
      badge.classList.add('bounce');
    }
  });
}

function showBasketToast(itemName) {
  let container = document.querySelector('#basket-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'basket-toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'basket-toast';
  toast.innerHTML = `
    <span class="basket-toast-icon">🥦</span>
    <div>
      <div style="font-weight: 700; font-size: 0.88rem; color:#fff;">Added to Basket!</div>
      <div style="font-size: 0.78rem; color: var(--color-secondary);">${itemName}</div>
    </div>
  `;
  container.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 50);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

function renderBasketList() {
  const drawer = document.querySelector('#basket-drawer');
  if (!drawer) return;

  const subtotal = basket.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmt = subtotal * appliedDiscount;
  const rawShipping = (subtotal >= 35 || subtotal === 0 || freeShippingPromo) ? 0 : 3.99;
  const total = Math.max(0, subtotal - discountAmt + rawShipping);

  // Calculate Eco Savings
  // Packaging offsets: jars: 2.5kg, crate: 1.5kg, mesh: 0.8kg
  let packagingOffset = 0.8;
  if (selectedPackaging === 'jars') packagingOffset = 2.5;
  else if (selectedPackaging === 'crate') packagingOffset = 1.5;

  // Delivery slot offsets: Carbon-Neutral slots give +1.2kg offset
  const isCarbonNeutralSlot = selectedDeliverySlot.includes('Morning') || selectedDeliverySlot.includes('Evening');
  const deliveryOffset = isCarbonNeutralSlot ? 1.2 : 0;

  const itemsOffset = basket.reduce((sum, item) => sum + (item.quantity * 0.45), 0);
  const ecoSavedKg = basket.length > 0 ? (itemsOffset + packagingOffset + deliveryOffset) : 0;
  const ecoPercent = Math.min((ecoSavedKg / 8) * 100, 100);

  let ecoGrade = 'B Transit footprint';
  if (ecoSavedKg >= 5) ecoGrade = '🌿 A++ Eco Champion';
  else if (ecoSavedKg >= 3) ecoGrade = '🌿 A+ Green Hero';
  else if (ecoSavedKg >= 1.5) ecoGrade = '🌿 A Eco Conscious';

  // Check if skeleton is present
  let cubeContainer = drawer.querySelector('.checkout-cube-container');
  if (!cubeContainer) {
    drawer.innerHTML = `
      <div class="basket-header">
        <h3>Your Shopping Basket</h3>
        <button class="basket-close-btn" id="basket-drawer-close" aria-label="Close basket">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      
      <div class="step-indicator-bar">
        <div class="step-dot" id="dot-step-1">1</div>
        <div class="step-dot" id="dot-step-2">2</div>
        <div class="step-dot" id="dot-step-3">3</div>
        <div class="step-dot" id="dot-step-4">✔</div>
      </div>

      <div class="checkout-cube-viewport">
        <div class="checkout-cube-container">
          <div class="checkout-cube-face step-1"></div>
          <div class="checkout-cube-face step-2"></div>
          <div class="checkout-cube-face step-3"></div>
          <div class="checkout-cube-face step-4"></div>
        </div>
      </div>
    `;
    cubeContainer = drawer.querySelector('.checkout-cube-container');
  }

  // Update container step class
  const activeStep = (checkoutStep === 3.5) ? 3 : checkoutStep;
  cubeContainer.className = `checkout-cube-container show-step-${activeStep}`;

  // Update indicator dots
  const dot1 = drawer.querySelector('#dot-step-1');
  const dot2 = drawer.querySelector('#dot-step-2');
  const dot3 = drawer.querySelector('#dot-step-3');
  const dot4 = drawer.querySelector('#dot-step-4');

  if (dot1 && dot2 && dot3 && dot4) {
    dot1.className = `step-dot ${activeStep >= 1 ? 'active' : ''} ${activeStep > 1 ? 'completed' : ''}`;
    dot2.className = `step-dot ${activeStep >= 2 ? 'active' : ''} ${activeStep > 2 ? 'completed' : ''}`;
    dot3.className = `step-dot ${activeStep >= 3 ? 'active' : ''} ${activeStep > 3 ? 'completed' : ''}`;
    dot4.className = `step-dot ${activeStep >= 4 ? 'active' : ''}`;
  }

  // --- POPULATE STEP 1 ---
  const step1Face = cubeContainer.querySelector('.checkout-cube-face.step-1');
  if (step1Face) {
    const progressPercent = Math.min((subtotal / 35) * 100, 100);
    let progressText = '';
    if (subtotal >= 35 || freeShippingPromo) {
      progressText = `<span>🎉 <strong>Free Shipping Unlocked!</strong></span>`;
    } else {
      progressText = `<span>Only <strong>$${(35 - subtotal).toFixed(2)}</strong> away from Free Delivery!</span> <span>$${subtotal.toFixed(2)} / $35</span>`;
    }

    step1Face.innerHTML = `
      <div class="basket-items-list">
        ${basket.length === 0 ? `
          <div style="text-align: center; color: var(--color-text-muted); margin-top: 50px;">
            <span style="font-size: 2.5rem; display:block; margin-bottom:10px;">🛒</span>
            Your basket is empty.
            <button class="btn btn-secondary" id="close-empty-basket-btn" style="margin-top:15px; font-size:0.8rem; padding: 6px 12px;">Go Shop</button>
          </div>
        ` : basket.map(item => {
          const imgUrl = item.image || 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80';
          return `
            <div class="basket-item-3d" data-id="${item.id}">
              <img class="basket-item-img" src="${imgUrl}" alt="${item.name}">
              <div class="basket-item-details">
                <div class="basket-item-title">${item.name}</div>
                <div class="basket-item-subtitle">${item.unit} &times; ${item.quantity}</div>
                <div class="qty-controls-3d">
                  <button class="qty-btn-3d qty-minus" data-id="${item.id}">-</button>
                  <span class="qty-val">${item.quantity}</span>
                  <button class="qty-btn-3d qty-plus" data-id="${item.id}">+</button>
                </div>
              </div>
              <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
                <div class="basket-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="btn-remove-3d" data-remove-id="${item.id}">Remove</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${basket.length > 0 ? `
        <div class="eco-hud-container">
          <div class="eco-hud-gauge">
            <svg class="eco-hud-svg" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="20" class="eco-circle-bg"></circle>
              <circle cx="22" cy="22" r="20" class="eco-circle-fill" style="stroke-dashoffset: ${125.6 - (125.6 * ecoPercent) / 100}"></circle>
            </svg>
            <span class="eco-hud-leaf">🌿</span>
          </div>
          <div class="eco-hud-info">
            <span class="eco-hud-title">Eco Impact Score</span>
            <span class="eco-hud-value">${ecoSavedKg.toFixed(2)} kg CO₂ Saved</span>
            <span class="eco-hud-grade">${ecoGrade}</span>
          </div>
        </div>

        <div class="shipping-progress-container">
          <div class="shipping-progress-text">${progressText}</div>
          <div class="shipping-progress-bar-bg">
            <div class="shipping-progress-bar-fill" style="width: ${freeShippingPromo ? 100 : progressPercent}%">
              <span class="shipping-truck-icon" style="right: -8px;">🚚</span>
            </div>
          </div>
        </div>

        ${appliedPromoCode ? `
          <div class="promo-active-badge">
            <span>Code <strong>${appliedPromoCode}</strong> applied ${appliedDiscount > 0 ? `(${(appliedDiscount * 100)}% off)` : '(Free Shipping)'}</span>
            <button class="promo-remove-btn" id="remove-promo-btn">&times;</button>
          </div>
        ` : `
          <div class="promo-box">
            <input type="text" class="promo-input" id="promo-code-input" placeholder="PROMO CODE (GREEN15, SOILPASS, FREEFRESH)" style="text-transform: uppercase;">
            <button class="promo-btn" id="apply-promo-btn">Apply</button>
          </div>
          <div id="promo-error-msg" style="color: #ff9e9e; font-size: 0.72rem; margin-top: -8px; margin-bottom: 8px; display: none;"></div>
        `}

        <div class="basket-footer">
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
            <button class="btn btn-secondary" id="clear-basket-btn" style="padding: 4px 8px; font-size: 0.72rem;">Clear Basket</button>
          </div>
          <div class="basket-detail-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          ${appliedDiscount > 0 ? `
            <div class="basket-detail-row" style="color: var(--color-secondary);">
              <span>Discount (${appliedPromoCode}):</span>
              <span>-$${discountAmt.toFixed(2)}</span>
            </div>
          ` : ''}
          <div class="basket-detail-row">
            <span>Carbon-Neutral Shipping:</span>
            <span>${rawShipping === 0 ? '<strong style="color: var(--color-secondary)">FREE</strong>' : `$${rawShipping.toFixed(2)}`}</span>
          </div>
          <div class="basket-total-row" style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px;">
            <span>Total Price:</span>
            <span id="basket-total-price">$${total.toFixed(2)}</span>
          </div>
          <button class="btn btn-primary" id="btn-goto-step-2" style="width: 100%; margin-top: 6px; box-shadow: 0 0 15px rgba(170,204,145,0.25);">Proceed to Delivery</button>
        </div>
      ` : ''}
    `;
  }

  // --- POPULATE STEP 2 ---
  const step2Face = cubeContainer.querySelector('.checkout-cube-face.step-2');
  if (step2Face) {
    step2Face.innerHTML = `
      <div style="flex-grow: 1; overflow-y: auto; padding-right: 6px;">
        <h4 style="color:#fff; margin-bottom:10px; font-size:0.92rem;">Delivery Address</h4>
        <input type="text" class="checkout-input" id="checkout-name" placeholder="Full Name" value="${checkoutInfo.name}">
        <input type="text" class="checkout-input" id="checkout-phone" placeholder="Phone Number" value="${checkoutInfo.phone}">
        <input type="text" class="checkout-input" id="checkout-address" placeholder="Delivery Address" value="${checkoutInfo.address}">
        <textarea class="checkout-input" id="checkout-notes" placeholder="Delivery notes (gate codes, delivery window etc.)" rows="2">${checkoutInfo.notes}</textarea>
        
        <h4 style="color:#fff; margin-top:10px; margin-bottom:2px; font-size:0.92rem;">Organic Packaging Tier</h4>
        <p style="font-size:0.7rem; color:var(--color-sage); margin-bottom:8px;">Select packaging that supports sustainable shipping.</p>
        <div class="packaging-grid">
          <div class="packaging-card ${selectedPackaging === 'mesh' ? 'selected' : ''}" data-pack="mesh">
            <span class="packaging-icon">🌿</span>
            <span class="packaging-title">Eco-Mesh</span>
            <span class="packaging-carbon">Carbon: A</span>
          </div>
          <div class="packaging-card ${selectedPackaging === 'crate' ? 'selected' : ''}" data-pack="crate">
            <span class="packaging-icon">📦</span>
            <span class="packaging-title">Eco-Crate</span>
            <span class="packaging-carbon">Carbon: A+</span>
          </div>
          <div class="packaging-card ${selectedPackaging === 'jars' ? 'selected' : ''}" data-pack="jars">
            <span class="packaging-icon">🍯</span>
            <span class="packaging-title">Glass Loop</span>
            <span class="packaging-carbon">Carbon: A++</span>
          </div>
        </div>

        <div class="scheduler-container">
          <h4 style="color:#fff; margin-bottom:2px; font-size:0.92rem;">Delivery Scheduling Slot</h4>
          <p style="font-size:0.7rem; color:var(--color-sage); margin-bottom:6px;">Choose carbon-neutral slots to minimize transit emissions.</p>
          
          <div style="display:flex; gap:6px;">
            <button class="btn ${selectedDeliveryDate === 'Today' ? 'btn-primary' : 'btn-secondary'}" id="btn-date-today" style="flex:1; padding:6px 4px; font-size:0.75rem;">Today</button>
            <button class="btn ${selectedDeliveryDate === 'Tomorrow' ? 'btn-primary' : 'btn-secondary'}" id="btn-date-tomorrow" style="flex:1; padding:6px 4px; font-size:0.75rem;">Tomorrow</button>
            <button class="btn ${selectedDeliveryDate === 'Jun 4' ? 'btn-primary' : 'btn-secondary'}" id="btn-date-jun4" style="flex:1; padding:6px 4px; font-size:0.75rem;">Jun 4</button>
          </div>

          <div class="scheduler-slots-grid">
            <div class="scheduler-slot-btn ${selectedDeliverySlot === 'Morning (8AM - 12PM)' ? 'selected' : ''}" data-slot="Morning (8AM - 12PM)">
              <span class="scheduler-slot-time">8AM - 12PM</span>
              <span class="scheduler-slot-tag">🌿 Eco-Fleet</span>
            </div>
            <div class="scheduler-slot-btn ${selectedDeliverySlot === 'Afternoon (12PM - 4PM)' ? 'selected' : ''}" data-slot="Afternoon (12PM - 4PM)">
              <span class="scheduler-slot-time">12PM - 4PM</span>
              <span class="scheduler-slot-tag" style="color:rgba(255,255,255,0.4)">Standard</span>
            </div>
            <div class="scheduler-slot-btn ${selectedDeliverySlot === 'Evening (4PM - 8PM)' ? 'selected' : ''}" data-slot="Evening (4PM - 8PM)">
              <span class="scheduler-slot-time">4PM - 8PM</span>
              <span class="scheduler-slot-tag">🌿 Eco-Fleet</span>
            </div>
          </div>
        </div>
      </div>

      <div class="basket-footer">
        <div style="display:flex; gap:10px;">
          <button class="btn btn-secondary" id="btn-back-to-1" style="flex:1;">Back</button>
          <button class="btn btn-primary" id="btn-goto-step-3" style="flex:1.5; box-shadow: 0 0 15px rgba(170,204,145,0.25);">Proceed to Payment</button>
        </div>
      </div>
    `;
  }

  // --- POPULATE STEP 3 ---
  const step3Face = cubeContainer.querySelector('.checkout-cube-face.step-3');
  if (step3Face) {
    step3Face.innerHTML = `
      <div style="flex-grow: 1; overflow-y: auto; padding-right: 6px; position:relative;">
        
        <!-- Processing loading overlay -->
        <div class="secure-loader-overlay" style="display: ${checkoutStep === 3.5 ? 'flex' : 'none'}; position: absolute; top:-10px; left:-10px; width:calc(100% + 20px); height:calc(100% + 20px); background: rgba(3, 14, 9, 0.96); z-index:200; flex-direction:column; justify-content:center; align-items:center; border-radius:12px;">
          <div class="secure-spinner"></div>
          <div class="secure-loader-text" style="margin-top: 15px;">Securing Transaction...</div>
          <p style="font-size: 0.72rem; color: var(--color-sage); text-align: center; max-width: 250px; margin-top:10px; padding:0 var(--spacing-md);">
            Verifying agricultural carbon credits and packaging loop allocations...
          </p>
        </div>

        <h4 style="color:#fff; margin-bottom:6px; font-size:0.92rem;">Secure Payment Method</h4>
        
        <div class="card-container-3d">
          <div class="credit-card-3d" id="credit-card-3d">
            <div class="card-face card-face-front">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div class="card-chip"></div>
                <div class="card-logo-icon">GreenBasket</div>
              </div>
              <div class="card-num-display" id="card-num-display">${paymentCardInfo.number || '•••• •••• •••• ••••'}</div>
              <div class="card-meta-row">
                <div>
                  <div style="font-size:0.58rem; opacity:0.7;">Card Holder</div>
                  <div class="card-holder-display" id="card-holder-display">${paymentCardInfo.name.toUpperCase() || 'YOUR NAME'}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:0.58rem; opacity:0.7;">Expires</div>
                  <div id="card-expiry-display">${paymentCardInfo.expiry || 'MM/YY'}</div>
                </div>
              </div>
            </div>
            <div class="card-face card-face-back">
              <div class="card-strip"></div>
              <div class="card-signature-area">
                <div class="card-cvv-display" id="card-cvv-display">${paymentCardInfo.cvv || '•••'}</div>
              </div>
              <div style="font-size:0.52rem; text-align:center; opacity:0.5; margin-top:20px;">
                SECURE CRYPTOGRAPHIC TOKEN GENERATION
              </div>
            </div>
          </div>
        </div>
        
        <input type="text" class="checkout-input" id="card-number-input" placeholder="Card Number (16 digits)" maxlength="19" value="${paymentCardInfo.number}">
        <input type="text" class="checkout-input" id="card-name-input" placeholder="Cardholder Name" value="${paymentCardInfo.name}">
        <div style="display:flex; gap:10px;">
          <input type="text" class="checkout-input" id="card-expiry-input" placeholder="MM/YY" maxlength="5" value="${paymentCardInfo.expiry}">
          <input type="text" class="checkout-input" id="card-cvv-input" placeholder="CVV" maxlength="3" value="${paymentCardInfo.cvv}">
        </div>
        <div id="payment-error-msg" style="color: #ff9e9e; font-size: 0.72rem; margin-top: -4px; margin-bottom: 8px; display: none;"></div>
      </div>

      <div class="basket-footer">
        <div class="basket-detail-row">
          <span>Total Subtotal:</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        ${appliedDiscount > 0 ? `
          <div class="basket-detail-row" style="color: var(--color-secondary);">
            <span>Discount (${appliedPromoCode}):</span>
            <span>-$${discountAmt.toFixed(2)}</span>
          </div>
        ` : ''}
        <div class="basket-detail-row">
          <span>Carbon-Neutral Shipping:</span>
          <span>${rawShipping === 0 ? '<strong style="color: var(--color-secondary)">FREE</strong>' : `$${rawShipping.toFixed(2)}`}</span>
        </div>
        <div class="basket-total-row" style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 6px; margin-bottom: 10px;">
          <span>Total Paid:</span>
          <span>$${total.toFixed(2)}</span>
        </div>
        
        <div style="display:flex; gap:10px;">
          <button class="btn btn-secondary" id="btn-back-to-2" style="flex:1;">Back</button>
          <button class="btn btn-primary" id="btn-complete-checkout" style="flex:1.5; box-shadow: 0 0 15px rgba(170, 204, 145, 0.35);">Pay Securely</button>
        </div>
      </div>
    `;
  }

  // --- POPULATE STEP 4 ---
  const step4Face = cubeContainer.querySelector('.checkout-cube-face.step-4');
  if (step4Face) {
    step4Face.innerHTML = `
      <div class="confetti-holder"></div>
      <div class="basket-header">
        <h3>Order Confirmed!</h3>
        <button class="basket-close-btn" id="basket-success-close" aria-label="Close basket">&times;</button>
      </div>
      <div style="flex-grow: 1; overflow-y: auto; padding-right: 6px; text-align: center; display: flex; flex-direction: column; justify-content: center; align-items: center;">
        <span style="font-size: 2.8rem; margin-bottom: 8px;">🎉</span>
        <h4 style="color:#fff; margin-bottom: 4px;">Thank you, ${checkoutInfo.name || 'Organic Shopper'}!</h4>
        <p style="font-size: 0.78rem; color: var(--color-secondary); font-weight: 600; margin-bottom: 12px;">Your carbon-neutral delivery is scheduled.</p>
        
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); padding: 10px; border-radius: 10px; width: 100%; font-size: 0.78rem; text-align: left; margin-bottom: 12px;">
          <div style="display:flex; justify-content:space-between; margin-bottom: 4px;">
            <span style="color:var(--color-sage);">Address:</span>
            <span style="color:#fff; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:200px;">${checkoutInfo.address}</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 4px;">
            <span style="color:var(--color-sage);">Packaging:</span>
            <span style="color:#fff; font-weight:600; text-transform: capitalize;">${selectedPackaging} Loop</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 4px;">
            <span style="color:var(--color-sage);">Delivery Slot:</span>
            <span style="color:#fff; font-weight:600;">${selectedDeliveryDate}, ${selectedDeliverySlot.split(' ')[0]}</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--color-sage);">Total Paid:</span>
            <span style="color:var(--color-secondary); font-weight:700;">$${total.toFixed(2)}</span>
          </div>
        </div>

        <h5 style="color:#fff; font-size:0.78rem; text-align:left; width:100%; margin-bottom:4px; font-weight:700;">Optimized Transport Route</h5>
        <div class="success-map-depth">
          <svg class="map-route-svg" viewBox="0 0 360 150">
            <circle cx="30" cy="120" r="6" class="map-pin-farm"></circle>
            <text x="40" y="125" fill="#AACC91" font-size="9" font-weight="700">ORGANIC FARM</text>
            
            <circle cx="320" cy="30" r="6" class="map-pin"></circle>
            <text x="265" y="25" fill="#ff9e9e" font-size="9" font-weight="700">YOUR HOME</text>
            
            <path d="M 30 120 Q 120 40, 240 100 T 320 30" fill="none" class="map-line-back"></path>
            <path id="active-route-line" d="M 30 120 Q 120 40, 240 100 T 320 30" fill="none" class="map-line-active"></path>
            
            <g class="map-truck">
              <rect x="-8" y="-4" width="16" height="8" rx="2" fill="#AACC91"></rect>
              <rect x="4" y="-3" width="5" height="6" fill="#fff" rx="1"></rect>
              <circle cx="-4" cy="4" r="2" fill="#000"></circle>
              <circle cx="4" cy="4" r="2" fill="#000"></circle>
            </g>
          </svg>
        </div>
        <p style="font-size: 0.7rem; color: var(--color-sage);">Carbon footprint reduced by 42% via optimized routing.</p>
      </div>
      <div class="basket-footer">
        <button class="btn btn-primary" id="success-done-btn" style="width:100%;">Close & Continue Shopping</button>
      </div>
    `;
    triggerConfetti();
  }

  attachBasketEventListeners(drawer);
}

function attachBasketEventListeners(drawer) {
  // Close buttons
  const closeBtn = drawer.querySelector('#basket-drawer-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  }

  const successCloseBtn = drawer.querySelector('#basket-success-close');
  const successDoneBtn = drawer.querySelector('#success-done-btn');
  const resetFn = () => {
    basket = [];
    checkoutStep = 1;
    appliedPromoCode = '';
    appliedDiscount = 0;
    freeShippingPromo = false;
    selectedDeliveryDate = 'Today';
    selectedDeliverySlot = 'Morning (8AM - 12PM)';
    selectedPackaging = 'mesh';
    checkoutInfo = { name: '', phone: '', address: '', notes: '' };
    paymentCardInfo = { number: '', name: '', expiry: '', cvv: '' };
    updateBasketCount();
    drawer.classList.remove('open');
    renderBasketList();
  };
  if (successCloseBtn) successCloseBtn.addEventListener('click', resetFn);
  if (successDoneBtn) successDoneBtn.addEventListener('click', resetFn);

  const goShopBtn = drawer.querySelector('#close-empty-basket-btn');
  if (goShopBtn) {
    goShopBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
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
    });
  }

  // Quantity controls on step 1
  drawer.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const item = basket.find(i => i.id == id);
      if (item) {
        item.quantity += 1;
        updateBasketCount();
        renderBasketList();
      }
    });
  });

  drawer.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const item = basket.find(i => i.id == id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          updateBasketCount();
          renderBasketList();
        } else {
          const itemCard = btn.closest('.basket-item-3d');
          if (itemCard) {
            removeBasketItemWithAnimation(id, itemCard);
          } else {
            basket = basket.filter(i => i.id != id);
            updateBasketCount();
            renderBasketList();
          }
        }
      }
    });
  });

  drawer.querySelectorAll('.btn-remove-3d').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-remove-id');
      const itemCard = btn.closest('.basket-item-3d');
      if (itemCard) {
        removeBasketItemWithAnimation(id, itemCard);
      } else {
        basket = basket.filter(i => i.id != id);
        updateBasketCount();
        renderBasketList();
      }
    });
  });

  // Card 3D hover tilt effect
  drawer.querySelectorAll('.basket-item-3d').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rx = -(y / (rect.height / 2)) * 3;
      const ry = (x / (rect.width / 2)) * 3;
      card.style.transform = `translateZ(10px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  const clearBtn = drawer.querySelector('#clear-basket-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      basket = [];
      updateBasketCount();
      renderBasketList();
    });
  }

  // Promo code
  const applyPromoBtn = drawer.querySelector('#apply-promo-btn');
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const input = drawer.querySelector('#promo-code-input');
      const errorMsg = drawer.querySelector('#promo-error-msg');
      const code = input.value.trim().toUpperCase();

      if (code === 'GREEN15') {
        appliedPromoCode = 'GREEN15';
        appliedDiscount = 0.15;
        freeShippingPromo = false;
        renderBasketList();
      } else if (code === 'SOILPASS') {
        appliedPromoCode = 'SOILPASS';
        appliedDiscount = 0.20;
        freeShippingPromo = false;
        renderBasketList();
      } else if (code === 'FREEFRESH') {
        appliedPromoCode = 'FREEFRESH';
        appliedDiscount = 0;
        freeShippingPromo = true;
        renderBasketList();
      } else {
        if (errorMsg) {
          errorMsg.textContent = 'Invalid code. Try GREEN15, SOILPASS, or FREEFRESH.';
          errorMsg.style.display = 'block';
        }
      }
    });
  }

  const removePromoBtn = drawer.querySelector('#remove-promo-btn');
  if (removePromoBtn) {
    removePromoBtn.addEventListener('click', () => {
      appliedPromoCode = '';
      appliedDiscount = 0;
      freeShippingPromo = false;
      renderBasketList();
    });
  }

  // Step transitions
  const gotoStep2Btn = drawer.querySelector('#btn-goto-step-2');
  if (gotoStep2Btn) {
    gotoStep2Btn.addEventListener('click', () => {
      checkoutStep = 2;
      renderBasketList();
    });
  }

  const backto1Btn = drawer.querySelector('#btn-back-to-1');
  if (backto1Btn) {
    backto1Btn.addEventListener('click', () => {
      checkoutStep = 1;
      renderBasketList();
    });
  }

  // Step 2 controls
  drawer.querySelectorAll('.packaging-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedPackaging = card.getAttribute('data-pack');
      renderBasketList();
    });
  });

  const dateToday = drawer.querySelector('#btn-date-today');
  const dateTomorrow = drawer.querySelector('#btn-date-tomorrow');
  const dateJun4 = drawer.querySelector('#btn-date-jun4');
  if (dateToday) {
    dateToday.addEventListener('click', () => {
      selectedDeliveryDate = 'Today';
      renderBasketList();
    });
  }
  if (dateTomorrow) {
    dateTomorrow.addEventListener('click', () => {
      selectedDeliveryDate = 'Tomorrow';
      renderBasketList();
    });
  }
  if (dateJun4) {
    dateJun4.addEventListener('click', () => {
      selectedDeliveryDate = 'Jun 4';
      renderBasketList();
    });
  }

  drawer.querySelectorAll('.scheduler-slot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDeliverySlot = btn.getAttribute('data-slot');
      renderBasketList();
    });
  });

  const checkoutName = drawer.querySelector('#checkout-name');
  if (checkoutName) {
    checkoutName.addEventListener('input', (e) => {
      checkoutInfo.name = e.target.value;
    });
  }
  const checkoutPhone = drawer.querySelector('#checkout-phone');
  if (checkoutPhone) {
    checkoutPhone.addEventListener('input', (e) => {
      checkoutInfo.phone = e.target.value;
    });
  }
  const checkoutAddress = drawer.querySelector('#checkout-address');
  if (checkoutAddress) {
    checkoutAddress.addEventListener('input', (e) => {
      checkoutInfo.address = e.target.value;
    });
  }
  const checkoutNotes = drawer.querySelector('#checkout-notes');
  if (checkoutNotes) {
    checkoutNotes.addEventListener('input', (e) => {
      checkoutInfo.notes = e.target.value;
    });
  }

  const gotoStep3Btn = drawer.querySelector('#btn-goto-step-3');
  if (gotoStep3Btn) {
    gotoStep3Btn.addEventListener('click', () => {
      if (!checkoutInfo.name || !checkoutInfo.phone || !checkoutInfo.address) {
        alert('Please fill out Name, Phone, and Address fields.');
        return;
      }
      checkoutStep = 3;
      renderBasketList();
    });
  }

  const backto2Btn = drawer.querySelector('#btn-back-to-2');
  if (backto2Btn) {
    backto2Btn.addEventListener('click', () => {
      checkoutStep = 2;
      renderBasketList();
    });
  }

  // Step 3 controls
  const cardNumInput = drawer.querySelector('#card-number-input');
  const cardNumDisplay = drawer.querySelector('#card-num-display');
  if (cardNumInput) {
    cardNumInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      let formatted = '';
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += ' ';
        formatted += value[i];
      }
      e.target.value = formatted.slice(0, 19);
      paymentCardInfo.number = e.target.value;
      if (cardNumDisplay) {
        cardNumDisplay.textContent = e.target.value || '•••• •••• •••• ••••';
      }
    });
  }

  const cardNameInput = drawer.querySelector('#card-name-input');
  const cardHolderDisplay = drawer.querySelector('#card-holder-display');
  if (cardNameInput) {
    cardNameInput.addEventListener('input', (e) => {
      paymentCardInfo.name = e.target.value;
      if (cardHolderDisplay) {
        cardHolderDisplay.textContent = e.target.value.toUpperCase() || 'YOUR NAME';
      }
    });
  }

  const cardExpiryInput = drawer.querySelector('#card-expiry-input');
  const cardExpiryDisplay = drawer.querySelector('#card-expiry-display');
  if (cardExpiryInput) {
    cardExpiryInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
      e.target.value = value.slice(0, 5);
      paymentCardInfo.expiry = e.target.value;
      if (cardExpiryDisplay) {
        cardExpiryDisplay.textContent = e.target.value || 'MM/YY';
      }
    });
  }

  const cardCvvInput = drawer.querySelector('#card-cvv-input');
  const cardCvvDisplay = drawer.querySelector('#card-cvv-display');
  const card3D = drawer.querySelector('#credit-card-3d');
  if (cardCvvInput) {
    cardCvvInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      e.target.value = value.slice(0, 3);
      paymentCardInfo.cvv = e.target.value;
      if (cardCvvDisplay) {
        cardCvvDisplay.textContent = e.target.value || '•••';
      }
    });
    cardCvvInput.addEventListener('focus', () => {
      if (card3D) card3D.classList.add('flipped');
    });
    cardCvvInput.addEventListener('blur', () => {
      if (card3D) card3D.classList.remove('flipped');
    });
  }

  const cardContainer = drawer.querySelector('.card-container-3d');
  if (cardContainer && card3D) {
    cardContainer.addEventListener('mousemove', (e) => {
      const rect = cardContainer.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / (rect.height / 2)) * 12;
      const rotateY = (x / (rect.width / 2)) * 12;
      card3D.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    cardContainer.addEventListener('mouseleave', () => {
      card3D.style.transform = '';
    });
  }

  const completeCheckoutBtn = drawer.querySelector('#btn-complete-checkout');
  if (completeCheckoutBtn) {
    completeCheckoutBtn.addEventListener('click', () => {
      const errorMsg = drawer.querySelector('#payment-error-msg');
      if (!paymentCardInfo.number || !paymentCardInfo.name || !paymentCardInfo.expiry || !paymentCardInfo.cvv) {
        if (errorMsg) {
          errorMsg.textContent = 'Please fill out all payment fields.';
          errorMsg.style.display = 'block';
        }
        return;
      }
      checkoutStep = 3.5;
      renderBasketList();

      setTimeout(() => {
        checkoutStep = 4;
        renderBasketList();
      }, 2000);
    });
  }
}

function removeBasketItemWithAnimation(id, cardElement) {
  cardElement.classList.add('deleting');
  setTimeout(() => {
    basket = basket.filter(item => item.id != id);
    updateBasketCount();
    renderBasketList();
  }, 400);
}

function triggerConfetti() {
  const holder = document.querySelector('.confetti-holder');
  if (!holder) return;
  holder.innerHTML = '';
  const colors = ['#AACC91', '#F7F8F4', '#D4AF37', '#8F9779'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = `${Math.random() * 1.5}s`;
    p.style.animationDuration = `${1.8 + Math.random() * 2}s`;
    holder.appendChild(p);
  }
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

  // --- Render Active Filter Pills HUD ---
  const pillsContainer = document.querySelector('#shop-active-filters-pills');
  if (pillsContainer) {
    const activeFilters = [];
    if (shopFilters.search) activeFilters.push({ key: 'search', label: `🔍 "${shopFilters.search}"` });
    if (shopFilters.category !== 'all') activeFilters.push({ key: 'category', label: `🍎 ${shopFilters.category}` });
    if (shopFilters.diet !== 'all') activeFilters.push({ key: 'diet', label: `🥗 ${shopFilters.diet}` });
    if (shopFilters.origin !== 'all') activeFilters.push({ key: 'origin', label: `🌍 ${shopFilters.origin}` });
    if (shopFilters.price !== 'all') activeFilters.push({ key: 'price', label: `🏷️ ${shopFilters.price}` });
    if (shopFilters.availability !== 'all') activeFilters.push({ key: 'availability', label: `📦 ${shopFilters.availability}` });

    if (activeFilters.length === 0) {
      pillsContainer.innerHTML = '';
    } else {
      let pillsHTML = `<span style="font-size:0.8rem; font-weight:700; color:var(--color-primary); margin-right:8px;">Active Sourcing Filters:</span>`;
      pillsHTML += activeFilters.map(f => `
        <span class="btn-tactile-3d btn-tactile-secondary" style="padding:6px 12px; font-size:0.75rem; border-radius:50px; display:flex; align-items:center; gap:6px; cursor:pointer;" data-clear-filter="${f.key}">
          <span>${f.label}</span>
          <strong style="color:var(--color-accent-brown); font-size:0.9rem;">&times;</strong>
        </span>
      `).join('');
      
      pillsHTML += `
        <button class="btn-tactile-3d btn-tactile-primary" id="btn-shop-clear-all-pills" style="padding:6px 12px; font-size:0.72rem; border-radius:50px; cursor:pointer;">
          Clear All
        </button>
      `;
      pillsContainer.innerHTML = pillsHTML;

      // Bind Clear All button
      const clearAllBtn = pillsContainer.querySelector('#btn-shop-clear-all-pills');
      if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
          shopFilters.search = '';
          shopFilters.category = 'all';
          shopFilters.diet = 'all';
          shopFilters.origin = 'all';
          shopFilters.price = 'all';
          shopFilters.availability = 'all';

          // Sync sidebar inputs
          const searchInput = document.querySelector('#shop-search');
          if (searchInput) searchInput.value = '';
          
          document.querySelectorAll('.shop-filters-sidebar input[type="radio"]').forEach(radio => {
            if (radio.value === 'all') radio.checked = true;
          });

          renderShopProducts();
        });
      }

      // Bind Individual Pills Clear Click
      activeFilters.forEach(f => {
        const pill = pillsContainer.querySelector(`[data-clear-filter="${f.key}"]`);
        if (pill) {
          pill.addEventListener('click', () => {
            if (f.key === 'search') {
              shopFilters.search = '';
              const searchInput = document.querySelector('#shop-search');
              if (searchInput) searchInput.value = '';
            } else {
              shopFilters[f.key] = 'all';
              const radio = document.querySelector(`input[name="filter-${f.key}"][value="all"]`);
              if (radio) radio.checked = true;
            }
            renderShopProducts();
          });
        }
      });
    }
  }

  // Empty state handling
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding: 64px 24px; background: rgba(255,255,255,0.7); border:1px dashed var(--color-secondary); border-radius: var(--border-radius-lg); backdrop-filter:blur(10px);">
        <span style="font-size:3.5rem; display:block; margin-bottom:16px; animation: cardFloat 3s ease-in-out infinite;">🔍</span>
        <h3 style="font-size:1.6rem; color:var(--color-primary); font-family:var(--font-headings); font-weight:800; margin-bottom:8px;">No Sourcing Matches Found</h3>
        <p style="color:var(--color-text-muted); font-size:0.95rem; margin-bottom:20px; max-width:400px; margin-left:auto; margin-right:auto;">We couldn't find any products matching your specific agricultural preference parameters.</p>
        <button class="btn btn-primary btn-tactile-3d btn-tactile-primary" id="btn-shop-empty-reset" style="padding:10px 24px; border-radius:50px;">Reset All Sourcing Parameters</button>
      </div>
    `;

    const resetBtn = grid.querySelector('#btn-shop-empty-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        shopFilters.search = '';
        shopFilters.category = 'all';
        shopFilters.diet = 'all';
        shopFilters.origin = 'all';
        shopFilters.price = 'all';
        shopFilters.availability = 'all';

        const searchInput = document.querySelector('#shop-search');
        if (searchInput) searchInput.value = '';
        
        document.querySelectorAll('.shop-filters-sidebar input[type="radio"]').forEach(radio => {
          if (radio.value === 'all') radio.checked = true;
        });

        renderShopProducts();
      });
    }
    return;
  }

  // Render product cards grid
  grid.innerHTML = filtered.map((product, idx) => `
    <div class="product-card product-card-3d scroll-reveal" data-delay="${(idx % 4) + 1}" data-prod-id="${product.id}">
      <div class="card-3d-glow"></div>
      <div class="product-image-area">
        <img class="product-img-elevated" src="${product.image}" alt="${product.name}">
        <span class="product-badge">${product.availability}</span>
      </div>
      <div class="product-card-content">
        <span class="product-card-category">${product.category} &bull; ${product.origin}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <p class="product-card-desc">${product.desc}</p>
        
        <!-- Sourcing Micro Telemetry -->
        <div class="product-telemetry-hud">
          <div class="telemetry-hud-item">
            <span class="telemetry-hud-val">${(5 + (product.id % 25))} mi</span>
            <span class="telemetry-hud-lbl">Dist</span>
          </div>
          <div class="telemetry-hud-item">
            <span class="telemetry-hud-val">99.${(product.id % 9)}%</span>
            <span class="telemetry-hud-lbl">Water</span>
          </div>
          <div class="telemetry-hud-item">
            <span class="telemetry-hud-val">A++</span>
            <span class="telemetry-hud-lbl">Soil</span>
          </div>
        </div>

        <div class="product-card-meta">
          <span class="product-card-price">$${product.price.toFixed(2)} <span style="font-size:0.75rem; color:var(--color-text-muted); font-weight:normal;">/ ${product.unit}</span></span>
          <div class="product-actions">
            <button class="btn-tactile-3d btn-tactile-secondary btn-info" data-info-id="${product.id}" style="padding:6px 10px; font-size:0.75rem;">Info</button>
            <button class="btn-tactile-3d btn-tactile-primary btn-add" data-add-id="${product.id}" style="padding:6px 10px; font-size:0.75rem;">Add</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Bind 3D Mouse Movement Tilt Physics
  initProduct3DTilts();

  // Bind Featured slider buttons
  const featuredAddBtn = document.querySelector('#btn-shop-featured-add');
  const featuredInfoBtn = document.querySelector('#btn-shop-featured-info');
  
  if (featuredAddBtn) {
    featuredAddBtn.addEventListener('click', () => {
      const p = PRODUCTS.find(prod => prod.id === 3);
      if (p) addToBasket(p);
      const originalText = featuredAddBtn.textContent;
      featuredAddBtn.textContent = 'Added ✔';
      featuredAddBtn.style.backgroundColor = 'var(--color-secondary)';
      setTimeout(() => {
        featuredAddBtn.textContent = originalText;
        featuredAddBtn.style.backgroundColor = '';
      }, 1200);
    });
  }

  if (featuredInfoBtn) {
    featuredInfoBtn.addEventListener('click', () => {
      openProductModal(3);
    });
  }

  // Bind Card Info and Add buttons
  filtered.forEach(p => {
    const card = grid.querySelector(`[data-prod-id="${p.id}"]`);
    if (card) {
      const addBtn = card.querySelector(`[data-add-id="${p.id}"]`);
      if (addBtn) {
        addBtn.addEventListener('click', (e) => {
          e.stopPropagation();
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

      const infoBtn = card.querySelector(`[data-info-id="${p.id}"]`);
      if (infoBtn) {
        infoBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openProductModal(p.id);
        });
      }
    }
  });

  initScrollRevealObserver();
}

function initProduct3DTilts() {
  const cards = document.querySelectorAll('.product-card-3d');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const dx = x - (w / 2);
      const dy = y - (h / 2);

      const rx = -(dy / (h / 2)) * 10;
      const ry = (dx / (w / 2)) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;

      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        const px = (x / w) * 100;
        const py = (y / h) * 100;
        glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(170, 204, 145, 0.22) 0%, rgba(255, 255, 255, 0) 75%)`;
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

  // Bind mouse move 3D tilts for filters sidebar too
  const sidebar = document.querySelector('.shop-filters-sidebar');
  if (sidebar) {
    sidebar.addEventListener('mousemove', (e) => {
      const rect = sidebar.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      const dx = x - (w / 2);
      const dy = y - (h / 2);
      const rx = -(dy / (h / 2)) * 4;
      const ry = (dx / (w / 2)) * 4;
      sidebar.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    sidebar.addEventListener('mouseleave', () => {
      sidebar.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }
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
        renderBookingStatusPanel();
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
// 5. DIRECT VISIT BOOKING & PASS GENERATION
function initFarmBookingForm() {
  const container = document.querySelector('#booking-scheduler-card');
  if (!container) return;

  // Render Left Wizard based on current step state
  if (bookingWizardStep === 1) {
    // STEP 1: Experience & Farm Selection
    container.innerHTML = `
      <div style="animation: fadeInUp 0.4s ease-out;">
        <h3 style="color: var(--color-primary); margin-bottom: 8px; font-family: var(--font-headings); font-weight: 800; font-size: 1.4rem; display: flex; align-items: center; gap: 8px;">
          <span>1️⃣</span> Select Cooperative & Experience
        </h3>
        <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 20px;">
          Step 1 of 3: Select your target local grower partner and choose a custom organic farm experience.
        </p>

        <!-- Wizard progress bar -->
        <div class="wizard-stepper">
          <div class="wizard-stepper-progress" style="width: 0%;"></div>
          <div class="wizard-step-node active">1<span class="wizard-step-label">Grower</span></div>
          <div class="wizard-step-node">2<span class="wizard-step-label">Schedule</span></div>
          <div class="wizard-step-node">3<span class="wizard-step-label">Confirm</span></div>
        </div>

        <div class="planner-form-group" style="margin-bottom: 20px;">
          <label class="planner-form-label" style="font-weight: 700;">Cooperative Grower Partner</label>
          <select id="wizard-select-farm" class="planner-select" style="border-radius: 50px;">
            ${FARMERS.map(f => `<option value="${f.id}" ${bookingSelectedFarmId === f.id ? 'selected' : ''}>${f.name} (${f.location}) — ${f.acres} ac</option>`).join('')}
          </select>
        </div>

        <label class="planner-form-label" style="font-weight: 700; display: block; margin-bottom: 10px;">Select Guided Experience</label>
        <div class="wizard-experience-grid">
          <div class="experience-card-3d ${bookingSelectedExperience === 'tour' ? 'active' : ''}" data-exp="tour">
            <span style="font-size: 1.8rem;">🚜</span>
            <div>
              <span style="display: block; font-weight: 800; font-size: 0.88rem; color: var(--color-primary);">Classic Guided Tour</span>
              <span style="display: block; font-size: 0.72rem; color: var(--color-text-muted);">Compost sanctuary walks & organic field tours.</span>
            </div>
          </div>
          <div class="experience-card-3d ${bookingSelectedExperience === 'ladybug' ? 'active' : ''}" data-exp="ladybug">
            <span style="font-size: 1.8rem;">🐞</span>
            <div>
              <span style="display: block; font-weight: 800; font-size: 0.88rem; color: var(--color-primary);">Ladybug Release Excursion</span>
              <span style="display: block; font-size: 0.72rem; color: var(--color-text-muted);">Help release pesticide-free ladybugs into fields.</span>
            </div>
          </div>
          <div class="experience-card-3d ${bookingSelectedExperience === 'masterclass' ? 'active' : ''}" data-exp="masterclass">
            <span style="font-size: 1.8rem;">🍯</span>
            <div>
              <span style="display: block; font-weight: 800; font-size: 0.88rem; color: var(--color-primary);">Wild Honey Harvest</span>
              <span style="display: block; font-size: 0.72rem; color: var(--color-text-muted);">Guided honeycomb pressing at bee sanctuaries.</span>
            </div>
          </div>
          <div class="experience-card-3d ${bookingSelectedExperience === 'workshop' ? 'active' : ''}" data-exp="workshop">
            <span style="font-size: 1.8rem;">🌱</span>
            <div>
              <span style="display: block; font-weight: 800; font-size: 0.88rem; color: var(--color-primary);">Composting Workshop</span>
              <span style="display: block; font-size: 0.72rem; color: var(--color-text-muted);">Master regenerative composting bio-secrets.</span>
            </div>
          </div>
        </div>

        <button class="btn btn-primary" id="wizard-step1-next" style="width: 100%; border-radius: 50px; padding: 12px; font-weight: 700; margin-top: 10px;">
          Continue to Schedule ➔
        </button>
      </div>
    `;

    // Bind Farm select changes
    const farmSelect = container.querySelector('#wizard-select-farm');
    farmSelect.addEventListener('change', (e) => {
      bookingSelectedFarmId = parseInt(e.target.value);
    });

    // Bind experience card clicks
    container.querySelectorAll('.experience-card-3d').forEach(card => {
      card.addEventListener('click', () => {
        container.querySelectorAll('.experience-card-3d').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingSelectedExperience = card.getAttribute('data-exp');
        showBookingToast("Experience updated to: " + bookingSelectedExperience.toUpperCase(), "🎨");
      });
    });

    // Next step button
    container.querySelector('#wizard-step1-next').addEventListener('click', () => {
      bookingWizardStep = 2;
      initFarmBookingForm();
      showBookingToast("Loading Interactive 3D Calendar Grid...", "📅");
    });

  } else if (bookingWizardStep === 2) {
    // STEP 2: Interactive 3D Calendar and Day Selector
    container.innerHTML = `
      <div style="animation: fadeInUp 0.4s ease-out;">
        <h3 style="color: var(--color-primary); margin-bottom: 4px; font-family: var(--font-headings); font-weight: 800; font-size: 1.4rem; display: flex; align-items: center; gap: 8px;">
          <span>2️⃣</span> Select Visit Date & Slot
        </h3>
        <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 16px;">
          Step 2 of 3: Hover & tilt days in the 3D Holographic Month grid. Select an active day with available slots.
        </p>

        <!-- Wizard progress bar -->
        <div class="wizard-stepper">
          <div class="wizard-stepper-progress" style="width: 50%;"></div>
          <div class="wizard-step-node completed" onclick="setWizardStep(1)">1<span class="wizard-step-label">Grower</span></div>
          <div class="wizard-step-node active">2<span class="wizard-step-label">Schedule</span></div>
          <div class="wizard-step-node">3<span class="wizard-step-label">Confirm</span></div>
        </div>

        <div class="calendar-3d-perspective">
          <div class="calendar-3d-month-header">
            <button class="calendar-month-btn" id="cal-prev-month">◀</button>
            <h4 class="calendar-month-title" id="cal-month-title">June 2026</h4>
            <button class="calendar-month-btn" id="cal-next-month">▶</button>
          </div>

          <div class="calendar-3d-weekdays">
            <div class="calendar-3d-weekday">Su</div>
            <div class="calendar-3d-weekday">Mo</div>
            <div class="calendar-3d-weekday">Tu</div>
            <div class="calendar-3d-weekday">We</div>
            <div class="calendar-3d-weekday">Th</div>
            <div class="calendar-3d-weekday">Fr</div>
            <div class="calendar-3d-weekday">Sa</div>
          </div>

          <div class="calendar-3d-grid" id="calendar-days-grid">
            <!-- Dynamic days injected by renderInteractiveCalendarGrid() -->
          </div>
        </div>

        <div id="calendar-slots-panel" style="margin-top: 15px; display: none;">
          <label class="planner-form-label" style="font-weight: 700; display: block; margin-bottom: 8px;" id="selected-day-slots-title">Available Tour Slots</label>
          <div class="booking-slots-grid" id="calendar-slots-grid">
            <!-- Dynamic slots injected here -->
          </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 20px;">
          <button class="btn btn-secondary" onclick="setWizardStep(1)" style="flex: 1; border-radius: 50px; font-weight: 700; padding: 12px;">◀ Back</button>
          <button class="btn btn-primary" id="wizard-step2-next" style="flex: 2; border-radius: 50px; font-weight: 700; padding: 12px;" disabled>Continue to Confirmation ➔</button>
        </div>
      </div>
    `;

    renderInteractiveCalendarGrid();

    // Bind next month / prev month controls
    container.querySelector('#cal-prev-month').addEventListener('click', () => {
      bookingCalendarMonth--;
      if (bookingCalendarMonth < 0) {
        bookingCalendarMonth = 11;
        bookingCalendarYear--;
      }
      renderInteractiveCalendarGrid();
    });

    container.querySelector('#cal-next-month').addEventListener('click', () => {
      bookingCalendarMonth++;
      if (bookingCalendarMonth > 11) {
        bookingCalendarMonth = 0;
        bookingCalendarYear++;
      }
      renderInteractiveCalendarGrid();
    });

    // Next step button
    const step2Next = container.querySelector('#wizard-step2-next');
    step2Next.addEventListener('click', () => {
      bookingWizardStep = 3;
      initFarmBookingForm();
      showBookingToast("Step 2 completed successfully!", "🎟️");
    });

  } else if (bookingWizardStep === 3) {
    // STEP 3: Visitor details & confirmation
    const f = FARMERS.find(farmer => farmer.id === bookingSelectedFarmId);
    container.innerHTML = `
      <div style="animation: fadeInUp 0.4s ease-out;">
        <h3 style="color: var(--color-primary); margin-bottom: 4px; font-family: var(--font-headings); font-weight: 800; font-size: 1.4rem; display: flex; align-items: center; gap: 8px;">
          <span>3️⃣</span> Registered Visitor Details
        </h3>
        <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 16px;">
          Step 3 of 3: Provide email details, attendee sizes, and options to generate your 3D Holographic Tour Access Pass.
        </p>

        <!-- Wizard progress bar -->
        <div class="wizard-stepper">
          <div class="wizard-stepper-progress" style="width: 100%;"></div>
          <div class="wizard-step-node completed" onclick="setWizardStep(1)">1<span class="wizard-step-label">Grower</span></div>
          <div class="wizard-step-node completed" onclick="setWizardStep(2)">2<span class="wizard-step-label">Schedule</span></div>
          <div class="wizard-step-node active">3<span class="wizard-step-label">Confirm</span></div>
        </div>

        <form id="wizard-confirm-form">
          <div style="background: var(--color-bg-cream); border: 1.5px solid var(--color-border); border-radius: var(--border-radius-md); padding: 12px; margin-bottom: 15px; font-size: 0.82rem;">
            <div style="display: flex; justify-content: space-between; font-weight: 800; color: var(--color-primary); margin-bottom: 4px;">
              <span>Selected Grower:</span> <span>${f.name}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 700; color: var(--color-accent-brown); margin-bottom: 4px;">
              <span>Excursion Focus:</span> <span>${bookingSelectedExperience.toUpperCase()} Visit</span>
            </div>
            <div style="display: flex; justify-content: space-between; color: var(--color-text-muted);">
              <span>Visit Date & Time:</span> <span>${bookingSelectedDay} @ ${bookingSelectedSlot.split(' ')[0]}</span>
            </div>
          </div>

          <div class="planner-form-group" style="margin-bottom: 12px;">
            <label class="planner-form-label" for="booking-visitor-name" style="font-weight: 700;">Full Representative Name</label>
            <input type="text" id="booking-visitor-name" class="planner-input" required placeholder="e.g. Liam Sterling" style="border-radius: 50px;">
          </div>

          <div class="planner-form-group" style="margin-bottom: 12px;">
            <label class="planner-form-label" for="booking-visitor-email" style="font-weight: 700;">Confirmation Email Address</label>
            <input type="email" id="booking-visitor-email" class="planner-input" required placeholder="e.g. visitor@example.com" style="border-radius: 50px;">
          </div>

          <div class="planner-form-group" style="margin-bottom: 12px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label class="planner-form-label" for="booking-visitor-guests" style="font-weight: 700;">Total Attendees</label>
              <select id="booking-visitor-guests" class="planner-select" style="border-radius: 50px;">
                <option value="1">1 Person (Solo)</option>
                <option value="2" selected>2 People (Couple)</option>
                <option value="4">4 People (Family Package)</option>
                <option value="6">6 People (Private Group)</option>
              </select>
            </div>
            <div>
              <label class="planner-form-label" for="booking-snack-preference" style="font-weight: 700;">Snack Preference</label>
              <select id="booking-snack-preference" class="planner-select" style="border-radius: 50px;">
                <option value="organic-fruits">Fresh Farm Apples & Berries</option>
                <option value="raw-honeycomb">Lavender Honeycomb Sticks</option>
                <option value="vegan-dairy">Vegan Coconut Yogurt Cup</option>
                <option value="none">No Refreshment Box</option>
              </select>
            </div>
          </div>

          <div class="planner-form-group" style="margin-bottom: 20px;">
            <label style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.76rem; color: var(--color-text-muted); font-weight: 600; cursor: pointer;">
              <input type="checkbox" id="booking-safety-check" required style="margin-top: 2px;">
              <span>I confirm that all visitors will adhere to bio-security safety instructions (wear closed-toe shoes, do not touch bee structures without guides).</span>
            </label>
          </div>

          <div style="display: flex; gap: 10px;">
            <button type="button" class="btn btn-secondary" onclick="setWizardStep(2)" style="flex: 1; border-radius: 50px; font-weight: 700; padding: 12px;">◀ Back</button>
            <button type="submit" class="btn btn-primary" style="flex: 2; border-radius: 50px; font-weight: 700; padding: 12px; background: var(--color-primary); box-shadow: 0 4px 15px rgba(1, 45, 26, 0.25);">
              Confirm & Generate Pass ➔
            </button>
          </div>
        </form>
      </div>
    `;

    // Confirm booking submit
    const confirmForm = container.querySelector('#wizard-confirm-form');
    confirmForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const visitorName = container.querySelector('#booking-visitor-name').value;
      const visitorEmail = container.querySelector('#booking-visitor-email').value;
      const visitorGuests = parseInt(container.querySelector('#booking-visitor-guests').value);
      const visitorSnack = container.querySelector('#booking-snack-preference').value;

      const expNames = {
        tour: '🚜 Classic Guided Bio-Tour',
        ladybug: '🐞 Ladybug Release Sanctuary',
        masterclass: '🍯 Honeycomb Harvest Masterclass',
        workshop: '🌱 Soils Regeneration Workshop'
      };

      // Add to active bookings
      const newBooking = {
        id: Date.now(),
        farmId: bookingSelectedFarmId,
        farmName: f.name,
        location: f.location,
        date: bookingSelectedDay,
        timeSlot: bookingSelectedSlot,
        guestsCount: visitorGuests,
        email: visitorEmail,
        ticketCode: 'GBF-' + Math.floor(100000 + Math.random() * 900000),
        experience: bookingSelectedExperience,
        experienceName: expNames[bookingSelectedExperience] || '🚜 Guided Excursion',
        visitorName: visitorName,
        snackBox: visitorSnack
      };

      activeBookings.unshift(newBooking);
      farmersBookingPass = newBooking; // set current focus pass

      // Save to pass generation state
      bookingWizardStep = 1;
      bookingSelectedDay = null;
      bookingSelectedSlot = null;

      // Update counters
      const counterElement = document.querySelector('#hud-active-bookings-count');
      if (counterElement) counterElement.innerText = activeBookings.length;

      initFarmBookingForm();
      renderBookingStatusPanel();
      showBookingToast("Tour access pass generated successfully!", "⚡");
    });
  }

  // Trigger 3D tilts binding on newly loaded container elements
  initInteractive3DCalendarTilts();
}

function setWizardStep(step) {
  bookingWizardStep = step;
  initFarmBookingForm();
}

function renderInteractiveCalendarGrid() {
  const grid = document.querySelector('#calendar-days-grid');
  const title = document.querySelector('#cal-month-title');
  if (!grid || !title) return;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  title.innerText = `${monthNames[bookingCalendarMonth]} ${bookingCalendarYear}`;
  grid.innerHTML = '';

  const firstDay = new Date(bookingCalendarYear, bookingCalendarMonth, 1).getDay();
  const totalDays = new Date(bookingCalendarYear, bookingCalendarMonth + 1, 0).getDate();

  // Blank days for padding
  for (let i = 0; i < firstDay; i++) {
    const pad = document.createElement('div');
    pad.className = 'calendar-3d-day-card disabled';
    grid.appendChild(pad);
  }

  const todayDate = new Date();
  const curYear = todayDate.getFullYear();
  const curMonth = todayDate.getMonth();
  const curDayNum = todayDate.getDate();

  // Render month days
  for (let day = 1; day <= totalDays; day++) {
    const dayCard = document.createElement('div');
    dayCard.className = 'calendar-3d-day-card';
    
    const formattedDate = `${bookingCalendarYear}-${String(bookingCalendarMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    dayCard.setAttribute('data-date', formattedDate);

    // Disable past days
    const passDate = new Date(bookingCalendarYear, bookingCalendarMonth, day);
    const isPast = passDate < new Date(curYear, curMonth, curDayNum);
    
    if (isPast) {
      dayCard.classList.add('disabled');
    } else {
      dayCard.classList.add('has-slots');
    }

    if (bookingCalendarYear === curYear && bookingCalendarMonth === curMonth && day === curDayNum) {
      dayCard.classList.add('today');
    }

    if (bookingSelectedDay === formattedDate) {
      dayCard.classList.add('selected');
    }

    dayCard.innerHTML = `
      <span class="calendar-day-num">${day}</span>
      ${!isPast ? `
        <div class="calendar-day-dots">
          <div class="calendar-day-dot"></div>
          <div class="calendar-day-dot"></div>
        </div>
      ` : ''}
    `;

    // Click handler
    if (!isPast) {
      dayCard.addEventListener('click', () => {
        document.querySelectorAll('.calendar-3d-day-card').forEach(c => c.classList.remove('selected'));
        dayCard.classList.add('selected');
        bookingSelectedDay = formattedDate;
        
        // Render available time slots
        renderAvailableSlots(formattedDate);
      });
    }

    grid.appendChild(dayCard);
  }

  // Bind 3D tilt responsiveness to month days
  initInteractive3DCalendarTilts();
}

function renderAvailableSlots(dateStr) {
  const panel = document.querySelector('#calendar-slots-panel');
  const grid = document.querySelector('#calendar-slots-grid');
  const title = document.querySelector('#selected-day-slots-title');
  if (!panel || !grid) return;

  const dayOfWeek = new Date(dateStr).getDay();
  // Saturday (6) and Sunday (0) are weekends, weekdays are mon-fri
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  title.innerHTML = `Available Excursion Slots on <span style="color: var(--color-primary); font-weight: 800;">${dateStr}</span>`;
  panel.style.display = 'block';

  const slots = [
    { time: 'Morning Tour (9:00 AM - 11:30 AM)', capacity: '6 slots available', icon: '☀️', active: true },
    { time: 'Midday Picnic Tour (12:00 PM - 2:30 PM)', capacity: isWeekend ? '2 slots left' : 'Fully Booked', icon: '🧺', active: isWeekend },
    { time: 'Afternoon Sunset Tour (3:30 PM - 6:00 PM)', capacity: '4 slots available', icon: '🌇', active: true }
  ];

  grid.innerHTML = slots.map(slot => `
    <div class="booking-slot-chip ${!slot.active ? 'disabled' : ''} ${bookingSelectedSlot === slot.time ? 'active' : ''}" data-slot="${slot.time}">
      <span class="booking-slot-time">${slot.icon} ${slot.time.split(' ')[0]} ${slot.time.split(' ')[1]}</span>
      <span class="booking-slot-capacity">${slot.capacity}</span>
    </div>
  `).join('');

  // Bind click handlers
  grid.querySelectorAll('.booking-slot-chip:not(.disabled)').forEach(chip => {
    chip.addEventListener('click', () => {
      grid.querySelectorAll('.booking-slot-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      bookingSelectedSlot = chip.getAttribute('data-slot');

      // Enable next step button
      const nextBtn = document.querySelector('#wizard-step2-next');
      if (nextBtn) nextBtn.removeAttribute('disabled');

      showBookingToast("Selected Session: " + bookingSelectedSlot.split(' ')[0], "⏰");
    });
  });
}

function initInteractive3DCalendarTilts() {
  const cards = document.querySelectorAll('.calendar-3d-day-card:not(.disabled)');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const dx = x - (w / 2);
      const dy = y - (h / 2);

      const rx = -(dy / (h / 2)) * 15;
      const ry = (dx / (w / 2)) * 15;

      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.06, 1.06, 1.06) translateZ(8px)`;
      card.style.background = `rgba(255, 255, 255, 0.95)`;
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('selected')) {
        card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1.08, 1.08, 1.08) translateZ(15px)';
      } else {
        card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0)';
      }
      card.style.background = '';
    });
  });
}

// 3D Ticket Pass & Active Bookings Panel Renderer
function renderBookingStatusPanel() {
  const container = document.querySelector('#booking-status-card');
  if (!container) return;

  if (activeBookings.length === 0) {
    // If no bookings, show nice 3D placeholder
    container.innerHTML = `
      <div style="width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: var(--spacing-xl); text-align: center; background: rgba(255, 255, 255, 0.4); border: 1.5px dashed var(--color-border); border-radius: var(--border-radius-xl); animation: fadeInUp 0.4s ease-out;">
        <span style="font-size: 3.5rem; animation: floatAnim 3s infinite ease-in-out;">🎫</span>
        <h4 style="margin: 15px 0 6px 0; color: var(--color-primary); font-family: var(--font-headings); font-weight: 800; font-size: 1.2rem;">Holographic Ticket Standby</h4>
        <p style="color: var(--color-text-muted); font-size: 0.82rem; max-width: 250px; line-height: 1.4;">
          No active guided tours registered. Schedule an excursion on the left to activate your 3D digital boarding pass!
        </p>
      </div>
    `;
    return;
  }

  // Renders Active Bookings Itinerary panel plus a 3D rotating access ticket pass!
  if (!farmersBookingPass) farmersBookingPass = activeBookings[0];

  const t = farmersBookingPass;
  const daysDiff = Math.max(1, Math.floor((new Date(t.date) - new Date()) / (1000 * 60 * 60 * 24)));
  
  // Get mock weather
  const weatherIcons = ['☀️ Sunny (74°F)', '⛅ Partly Cloudy (69°F)', '🌤️ Breezy (72°F)', '🌧️ Light Rain (62°F)'];
  const mockWeather = weatherIcons[t.id % weatherIcons.length];

  container.innerHTML = `
    <div style="animation: fadeInUp 0.4s ease-out; display: flex; flex-direction: column; gap: var(--spacing-lg); width:100%;">
      <!-- Status Tabs Toggle: Itinerary / Holographic Pass View -->
      <div style="display: flex; gap: 8px; background: rgba(255, 255, 255, 0.6); padding: 4px; border-radius: 50px; border: 1px solid var(--color-border);">
        <button class="btn" id="btn-show-itinerary" style="flex: 1; border-radius: 50px; font-size: 0.72rem; padding: 6px 12px; font-weight: 700; background: ${farmersBookingPass ? 'transparent' : 'var(--color-primary)'}; color: ${farmersBookingPass ? 'var(--color-primary)' : '#fff'}; border: none;">
          📋 Itinerary (${activeBookings.length})
        </button>
        <button class="btn" id="btn-show-pass" style="flex: 1; border-radius: 50px; font-size: 0.72rem; padding: 6px 12px; font-weight: 700; background: ${farmersBookingPass ? 'var(--color-primary)' : 'transparent'}; color: ${farmersBookingPass ? '#fff' : 'var(--color-primary)'}; border: none;">
          🛰️ Holographic Ticket Pass
        </button>
      </div>

      <div id="booking-status-tab-content" style="min-height: 420px; display: flex; align-items: center; justify-content: center; width: 100%;">
        <!-- Render current ticket pass directly! -->
      </div>
    </div>
  `;

  const contentWrap = container.querySelector('#booking-status-tab-content');
  const btnItinerary = container.querySelector('#btn-show-itinerary');
  const btnPass = container.querySelector('#btn-show-pass');

  // Toggle active views
  const showItineraryView = () => {
    btnItinerary.style.background = 'var(--color-primary)';
    btnItinerary.style.color = '#fff';
    btnPass.style.background = 'transparent';
    btnPass.style.color = 'var(--color-primary)';

    contentWrap.innerHTML = `
      <div class="itinerary-panel-3d" style="width: 100%;">
        <h4 style="font-family: var(--font-headings); font-weight: 800; color: var(--color-primary); font-size: 1.1rem; margin: 0 0 10px 0;">My Registered Excursions</h4>
        <div style="display: flex; flex-direction: column; gap: var(--spacing-sm); max-height: 380px; overflow-y: auto; padding-right: 4px;">
          ${activeBookings.map(b => `
            <div class="itinerary-card-3d" style="border-left: 4.5px solid ${b.id === t.id ? 'var(--color-primary)' : 'var(--color-secondary)'}; background: ${b.id === t.id ? '#fff' : 'rgba(255, 255, 255, 0.75)'};">
              <div class="itinerary-info-row">
                <span class="itinerary-badge">${b.experienceName.split(' ')[1] || '🚜'} ${b.experienceName.split(' ').slice(2).join(' ')}</span>
                <span style="font-size: 0.65rem; color: var(--color-text-muted); font-weight: 700;">ID: ${b.ticketCode}</span>
              </div>
              <div style="font-weight: 800; font-size: 1rem; color: var(--color-primary);">${b.farmName}</div>
              
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; color: var(--color-accent-brown);">
                <span>📅 Date: ${b.date}</span>
                <span>⏰ Time: ${b.timeSlot.split(' ')[0]}</span>
              </div>
              
              <div style="display: flex; gap: 8px; margin-top: 5px; border-top: 1px solid var(--color-border); padding-top: 8px;">
                <button class="btn btn-primary btn-select-itinerary" data-id="${b.id}" style="flex: 2; padding: 4px 10px; font-size: 0.7rem; border-radius: 20px;">View 3D Pass</button>
                <button class="btn btn-secondary btn-cancel-itinerary" data-id="${b.id}" style="flex: 1; padding: 4px 10px; font-size: 0.7rem; border-radius: 20px; color: var(--color-accent-brown);">Cancel</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Bind selection clicks
    contentWrap.querySelectorAll('.btn-select-itinerary').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'));
        farmersBookingPass = activeBookings.find(b => b.id === id);
        showPassView();
      });
    });

    // Bind cancellation clicks
    contentWrap.querySelectorAll('.btn-cancel-itinerary').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'));
        cancelBookingById(id);
      });
    });
  };

  const showPassView = () => {
    btnPass.style.background = 'var(--color-primary)';
    btnPass.style.color = '#fff';
    btnItinerary.style.background = 'transparent';
    btnItinerary.style.color = 'var(--color-primary)';

    contentWrap.innerHTML = `
      <div class="ticket-3d-perspective" style="width: 100%;">
        <div class="ticket-3d-card" id="holographic-access-pass">
          <div class="ticket-hologram-overlay"></div>
          
          <!-- Front Face -->
          <div class="ticket-3d-face ticket-3d-front">
            <div class="ticket-header-3d">
              <span style="font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.85; display: block;">GreenBasket Access Pass</span>
              <h4 style="margin: 2px 0 0 0; font-family: var(--font-headings); font-weight: 900; font-size: 1.15rem; color: #fff;">Grower Excursion Pass</h4>
              <span style="position: absolute; right: 12px; top: 12px; font-size: 1.6rem; opacity: 0.2;">🌾</span>
            </div>

            <div class="ticket-body-3d">
              <div>
                <label style="font-size: 0.58rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display: block;">Cooperative Farm</label>
                <span style="font-weight: 900; font-size: 1.15rem; color: var(--color-primary); display: block; line-height: 1.1;">${t.farmName}</span>
                <span style="font-size: 0.72rem; color: var(--color-text-muted); font-weight: 700;">${t.location}</span>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
                <div>
                  <label style="font-size: 0.58rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display: block;">Visit Date</label>
                  <span style="font-weight: 800; font-size: 0.88rem; color: var(--color-text-dark);">${t.date}</span>
                </div>
                <div>
                  <label style="font-size: 0.58rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display: block;">Session Slot</label>
                  <span style="font-weight: 800; font-size: 0.85rem; color: var(--color-text-dark);">${t.timeSlot.split(' ')[0]}</span>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
                <div>
                  <label style="font-size: 0.58rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display: block;">Visitor Name</label>
                  <span style="font-weight: 700; font-size: 0.8rem; color: var(--color-text-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block;">${t.visitorName || 'Liam Sterling'}</span>
                </div>
                <div>
                  <label style="font-size: 0.58rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 800; display: block;">Capacity Size</label>
                  <span style="font-weight: 800; font-size: 0.82rem; color: var(--color-text-dark);">${t.guestsCount} Visitor(s)</span>
                </div>
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: 10px; margin-top: 10px;">
                <div class="weather-forecast-badge">
                  <span>⛅</span> <span>${mockWeather}</span>
                </div>
                <span style="font-size: 0.7rem; color: var(--color-primary); font-weight: 800; letter-spacing: 0.02em;">In ${daysDiff} day(s)</span>
              </div>
            </div>

            <!-- barcode scan line visual -->
            <div class="ticket-barcode-wrap">
              <span style="font-size: 0.65rem; font-weight: 800; color: var(--color-text-muted); margin-bottom: 4px; letter-spacing: 0.05em;">TICKET SCANNER ID: ${t.ticketCode}</span>
              <div class="ticket-scanner-line"></div>
              <div class="mock-barcode" style="width: 240px; height: 38px; background: repeating-linear-gradient(90deg, #071c13, #071c13 2px, transparent 2px, transparent 5px, #071c13 5px, #071c13 8px, transparent 8px, transparent 12px); opacity: 0.88;"></div>
              
              <div style="display: flex; gap: 8px; width: 100%; margin-top: 8px;">
                <button class="btn btn-secondary" id="btn-flip-pass" style="flex: 1; padding: 4px; font-size: 0.68rem; border-radius: 20px;">🛡️ Safety Info</button>
                <button class="btn btn-secondary" id="btn-reschedule-pass" style="flex: 1.2; padding: 4px; font-size: 0.68rem; border-radius: 20px;">⏰ Reschedule</button>
                <button class="btn btn-secondary" id="btn-cancel-pass" style="flex: 1; padding: 4px; font-size: 0.68rem; border-radius: 20px; color: var(--color-accent-brown);">Cancel</button>
              </div>
            </div>
          </div>

          <!-- Back Face -->
          <div class="ticket-3d-face ticket-3d-back">
            <div>
              <h4 style="font-family: var(--font-headings); font-weight: 900; color: var(--color-secondary); font-size: 1.3rem; margin: 0 0 10px 0;">🛡️ Visit Safety Guide</h4>
              <ul style="padding-left: 16px; margin: 0; font-size: 0.8rem; display: flex; flex-direction: column; gap: 8px; color: rgba(255, 255, 255, 0.85); font-weight: 600;">
                <li>Closed-toe shoes are mandatory across composting fields.</li>
                <li>Do not leave honey sanctuaries without guide instructions.</li>
                <li>Maintain a safe distance of 3 meters from heavy bee hives.</li>
                <li>Carbon-neutral shuttle departures occur every 30 minutes.</li>
              </ul>
            </div>
            
            <div style="text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 15px;">
              <p style="font-size: 0.72rem; color: rgba(255, 255, 255, 0.6); margin-bottom: 10px;">Return to front boarding screen</p>
              <button class="btn btn-secondary" id="btn-unflip-pass" style="border-radius: 20px; font-size: 0.72rem; padding: 4px 18px; font-weight: 700; background: var(--color-secondary); color: #fff; border: none;">Show Barcode</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const card3D = contentWrap.querySelector('#holographic-access-pass');
    
    // 3D Card Hover rotations
    card3D.addEventListener('mousemove', (e) => {
      const rect = card3D.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const dx = x - (w / 2);
      const dy = y - (h / 2);

      const rx = -(dy / (h / 2)) * 12;
      const ry = (dx / (w / 2)) * 12;

      // Maintain flip state check
      if (card3D.classList.contains('flipped')) {
        card3D.style.transform = `perspective(1000px) rotateY(180deg) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
      } else {
        card3D.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
      }
    });

    card3D.addEventListener('mouseleave', () => {
      if (card3D.classList.contains('flipped')) {
        card3D.style.transform = 'perspective(1000px) rotateY(180deg) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      } else {
        card3D.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
    });

    // Flip handlers
    contentWrap.querySelector('#btn-flip-pass').addEventListener('click', () => {
      card3D.classList.add('flipped');
      showBookingToast("Showing Safety Guidelines & Bio-auditing Checklist!", "🛡️");
    });

    contentWrap.querySelector('#btn-unflip-pass').addEventListener('click', () => {
      card3D.classList.remove('flipped');
    });

    // Cancel ticket pass
    contentWrap.querySelector('#btn-cancel-pass').addEventListener('click', () => {
      cancelBookingById(t.id);
    });

    // Reschedule ticket pass
    contentWrap.querySelector('#btn-reschedule-pass').addEventListener('click', () => {
      // Set wizard step to 2, keep grower selection and experience
      bookingSelectedFarmId = t.farmId;
      bookingSelectedExperience = t.experience;
      bookingWizardStep = 2;
      
      // Delete old booking so rescheduling replaces it
      activeBookings = activeBookings.filter(b => b.id !== t.id);
      farmersBookingPass = null;

      initFarmBookingForm();
      renderBookingStatusPanel();
      showBookingToast("Rescheduling activated. Select a new slot on calendar!", "⏰");
    });
  };

  // Bind outer tab switchers
  btnItinerary.addEventListener('click', () => showItineraryView());
  btnPass.addEventListener('click', () => showPassView());

  // Show ticket pass as default
  showPassView();
}

function cancelBookingById(id) {
  const index = activeBookings.findIndex(b => b.id === id);
  if (index !== -1) {
    const name = activeBookings[index].farmName;
    activeBookings.splice(index, 1);
    
    // Reset pass pointer if we deleted the current one
    if (farmersBookingPass && farmersBookingPass.id === id) {
      farmersBookingPass = activeBookings.length > 0 ? activeBookings[0] : null;
    }

    // Update counter
    const counterElement = document.querySelector('#hud-active-bookings-count');
    if (counterElement) counterElement.innerText = activeBookings.length;

    initFarmBookingForm();
    renderBookingStatusPanel();
    showBookingToast("Excursion to " + name + " cancelled successfully.", "🗑️");
  }
}

// 6. CROP CYCLES TIMELINE & ADVANCED CIRCULAR PROGRESS GAUGE
let activeCropSelection = 'Baby Spinach'; // default selection

function initFarmersSowingTimeline() {
  const container = document.querySelector('#sowing-timeline-area');
  if (!container) return;

  const database = {
    spring: [
      { crop: 'Baby Spinach', stage: 'Sowing Seed', progress: 25, duration: '20 days to sprout', farmer: 'Green Valley Farm', icon: '🌱', water: '12L/m²', soilIndex: 9.8, nitrogen: 'Low', carbon: '8kg CO₂ offset' },
      { crop: 'Organic Radishes', stage: 'Growing Vegetative', progress: 60, duration: '15 days to mature', farmer: 'Green Valley Farm', icon: '🌿', water: '18L/m²', soilIndex: 9.7, nitrogen: 'Medium', carbon: '12kg CO₂ offset' },
      { crop: 'Heirloom Strawberries', stage: 'Dawn Harvest', progress: 100, duration: 'Ready for shipping!', farmer: 'Sunroot Organic Fields', icon: '🍓', water: '30L/m²', soilIndex: 9.9, nitrogen: 'High', carbon: '22kg CO₂ offset' }
    ],
    summer: [
      { crop: 'Autumn Broccoli', stage: 'Sowing Seed', progress: 20, duration: '25 days to sprout', farmer: 'Green Valley Farm', icon: '🥦', water: '14L/m²', soilIndex: 9.6, nitrogen: 'Low', carbon: '9kg CO₂ offset' },
      { crop: 'Heirloom Tomatoes', stage: 'Vines Ripening', progress: 75, duration: '10 days to pick', farmer: 'Sunroot Fields', icon: '🍅', water: '28L/m²', soilIndex: 9.7, nitrogen: 'High', carbon: '20kg CO₂ offset' },
      { crop: 'Wildflower Honey', stage: 'Nectar Harvest', progress: 100, duration: 'Pressing honeycomb!', farmer: 'Pure Harvest Garden', icon: '🍯', water: '2L/m²', soilIndex: 9.9, nitrogen: 'None', carbon: '45kg CO₂ offset' }
    ],
    autumn: [
      { crop: 'Winter Oats/Wheat', stage: 'Sowing Seed', progress: 30, duration: 'Winter root dormant', farmer: 'EcoDairy Cooperative', icon: '🌾', water: '8L/m²', soilIndex: 9.4, nitrogen: 'Medium', carbon: '15kg CO₂ offset' },
      { crop: 'Orange Carrots', stage: 'Vegetative Growing', progress: 65, duration: '20 days to harvest', farmer: 'Green Valley Farm', icon: '🥕', water: '16L/m²', soilIndex: 9.8, nitrogen: 'Low', carbon: '14kg CO₂ offset' },
      { crop: 'Organic Red Apples', stage: 'Orchard Harvest', progress: 100, duration: 'Baskets shipping!', farmer: 'Sunroot Fields', icon: '🍎', water: '25L/m²', soilIndex: 9.6, nitrogen: 'High', carbon: '35kg CO₂ offset' }
    ],
    winter: [
      { crop: 'Windowsill Basil/Mint', stage: 'Greenhouse Sowing', progress: 40, duration: 'Greenhouse sprout', farmer: 'Pure Harvest Garden', icon: '🌱', water: '10L/m²', soilIndex: 9.9, nitrogen: 'Low', carbon: '5kg CO₂ offset' },
      { crop: 'Green Cabbage', stage: 'Cold Growing', progress: 55, duration: 'Slow growth cycles', farmer: 'Green Valley Farm', icon: '🥬', water: '20L/m²', soilIndex: 9.5, nitrogen: 'Medium', carbon: '18kg CO₂ offset' },
      { crop: 'Root Parsnips', stage: 'Deep Frost Harvest', progress: 100, duration: 'Sweetened by frost!', farmer: 'Green Valley Farm', icon: '🥔', water: '12L/m²', soilIndex: 9.8, nitrogen: 'High', carbon: '16kg CO₂ offset' }
    ]
  };

  const cropsList = database[sowingSeason] || database.spring;
  
  // Make sure the active selected crop exists in the current season, if not select the first one
  const exists = cropsList.some(c => c.crop === activeCropSelection);
  if (!exists && cropsList.length > 0) {
    activeCropSelection = cropsList[0].crop;
  }

  const activeCrop = cropsList.find(c => c.crop === activeCropSelection) || cropsList[0];

  // SVG dash array calculation (circumference = 2 * PI * r)
  // r = 80, circumference = 2 * 3.14159 * 80 = 502.6
  const circ = 502.6;
  const strokeOffset = circ - (activeCrop.progress / 100) * circ;

  container.innerHTML = `
    <!-- Left: Crop growth circular gauge indicator -->
    <div class="crop-circular-gauge-card">
      <div style="position: relative;">
        <svg class="growth-circle-svg">
          <circle class="growth-circle-bg" cx="90" cy="90" r="80"></circle>
          <circle class="growth-circle-fill" cx="90" cy="90" r="80" stroke-dasharray="${circ}" stroke-dashoffset="${strokeOffset}"></circle>
        </svg>
        <div class="growth-gauge-inner-content">
          <span class="growth-gauge-value">${activeCrop.progress}%</span>
          <span class="growth-gauge-label">GROWTH CYCLE</span>
        </div>
      </div>
      <h4 style="margin: 16px 0 2px 0; color: var(--color-primary); font-family: var(--font-headings); font-weight: 800; font-size: 1.25rem;">${activeCrop.icon} ${activeCrop.crop}</h4>
      <span style="font-size: 0.75rem; color: var(--color-accent-brown); font-weight: 800; text-transform: uppercase;">${activeCrop.stage}</span>
    </div>

    <!-- Right: Telemetry data panel and crop selection lists -->
    <div>
      <h4 style="font-family: var(--font-headings); font-weight: 800; color: var(--color-primary); font-size: 1rem; margin: 0 0 10px 0;">Cooperative Yield Focus</h4>
      <div class="crop-lifecycle-list" style="margin-bottom: 20px;">
        ${cropsList.map(item => `
          <div class="crop-lifecycle-item-3d ${activeCropSelection === item.crop ? 'active' : ''}" data-crop="${item.crop}">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 1.5rem;">${item.icon}</span>
              <div>
                <span style="display: block; font-weight: 800; font-size: 0.9rem; color: var(--color-primary);">${item.crop}</span>
                <span style="display: block; font-size: 0.7rem; color: var(--color-text-muted);">${item.duration}</span>
              </div>
            </div>
            <span style="font-weight: 800; color: var(--color-secondary); font-size: 0.85rem;">${item.progress}%</span>
          </div>
        `).join('')}
      </div>

      <!-- Live Sourcing Telemetry Logs HUD -->
      <div style="background: var(--color-bg-cream); border: 1.5px solid var(--color-border); border-radius: var(--border-radius-lg); padding: 14px;">
        <h5 style="color: var(--color-primary); margin: 0 0 10px 0; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; gap: 6px;">
          <span>🛰️</span> Biological Telemetry Logs
        </h5>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.76rem; font-weight: 700;">
          <div style="background: #fff; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between;">
            <span style="color: var(--color-text-muted);">Grower:</span>
            <span style="color: var(--color-primary);">${activeCrop.farmer.split(' ')[0]}</span>
          </div>
          <div style="background: #fff; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between;">
            <span style="color: var(--color-text-muted);">Water Audit:</span>
            <span style="color: var(--color-primary);">${activeCrop.water}</span>
          </div>
          <div style="background: #fff; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between;">
            <span style="color: var(--color-text-muted);">Soil Health:</span>
            <span style="color: var(--color-secondary);">${activeCrop.soilIndex}/10</span>
          </div>
          <div style="background: #fff; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between;">
            <span style="color: var(--color-text-muted);">Nitrogen profile:</span>
            <span style="color: var(--color-primary);">${activeCrop.nitrogen}</span>
          </div>
          <div style="background: #fff; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between; grid-column: 1 / -1;">
            <span style="color: var(--color-text-muted);">Net Carbon Offset:</span>
            <span style="color: var(--color-primary); font-weight: 800;">${activeCrop.carbon}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind selection clicks
  container.querySelectorAll('[data-crop]').forEach(item => {
    item.addEventListener('click', () => {
      activeCropSelection = item.getAttribute('data-crop');
      initFarmersSowingTimeline();
      showBookingToast("Queried crop telemetry: " + activeCropSelection, "🛰️");
    });
  });
}

// Utility Toast Notifications Box
function showBookingToast(message, icon = "⚡") {
  let box = document.querySelector('.booking-toast-box');
  if (!box) {
    box = document.createElement('div');
    box.className = 'booking-toast-box';
    document.body.appendChild(box);
  }

  const toast = document.createElement('div');
  toast.className = 'booking-toast';
  toast.innerHTML = `
    <span>${icon}</span>
    <span>${message}</span>
  `;

  box.appendChild(toast);

  // Auto remove toast
  setTimeout(() => {
    toast.remove();
  }, 3800);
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
  
  // Find which farmer partner grows this item
  const grower = FARMERS.find(f => f.productIds.includes(p.id)) || { name: 'Sunroot Orchards', location: 'Local Valley Partners', id: 1 };
  
  modalContent.innerHTML = `
    <!-- Top Progress Bar -->
    <div class="reader-progress-container" style="z-index: 20;">
      <div class="reader-progress-bar" id="prod-modal-progress" style="background: var(--color-primary); width: 100%;"></div>
    </div>

    <!-- Close Button -->
    <button class="modal-close-btn" aria-label="Close modal" id="close-prod-modal" style="z-index: 21;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    <!-- Parallax Image Area -->
    <div class="modal-img-area-cinematic" id="prod-modal-img-container">
      <img id="prod-modal-img" src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover; transform:scale(1.05);">
      <div class="modal-img-overlay"></div>
      <span class="modal-tag-floating" style="background-color: var(--color-primary); font-weight: 700; border-radius: 20px; padding: 4px 14px; color: #fff; font-size: 0.75rem; text-transform: uppercase; position: absolute; bottom: 12px; left: 16px; z-index: 5;">${p.category}</span>
    </div>

    <div class="modal-body-cinematic">
      <!-- General Sourcing Title -->
      <h2 style="font-size:2.2rem; color:var(--color-primary); margin-bottom:4px; font-family:var(--font-headings); font-weight:800;">${p.name}</h2>
      
      <!-- Sourcing Farm Info Badge -->
      <span style="font-size:0.85rem; font-weight:700; color:var(--color-accent-brown); text-transform:uppercase; display:block; margin-bottom:12px;">
        🌾 Direct Sourced Sowing Partner: 
        <a href="#" id="modal-farmer-link" style="color:var(--color-primary); text-decoration:underline; font-weight:800;" data-farmer-id="${grower.id}">${grower.name}</a>
      </span>
      
      <!-- Price and Unit -->
      <h3 style="color:var(--color-accent-brown); font-size:1.6rem; margin-bottom:12px; font-family:var(--font-headings); font-weight:800;">
        $${p.price.toFixed(2)} 
        <span style="font-size:0.9rem; font-weight:normal; color:var(--color-text-muted); font-family:var(--font-body);">/ ${p.unit}</span>
      </h3>
      
      <!-- Description -->
      <p style="font-size:0.95rem; line-height:1.6; color:var(--color-text-dark); margin-bottom:16px;">${p.desc}</p>
      
      <!-- Environmental Sourcing Telemetry Index & Progress Gauges -->
      <div style="background-color:var(--color-bg-cream); padding:16px; border-radius:12px; margin:20px 0; border:1px solid rgba(170, 204, 145, 0.35);">
        <h4 style="color:var(--color-primary); font-size:0.95rem; margin-bottom:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.05em;">📊 Earth & Sourcing Telemetry</h4>
        
        <div class="telemetry-gauge-wrap">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
            <span>Soil Nutrient Health</span>
            <span style="color:var(--color-primary);">96% (Organic Rich A++)</span>
          </div>
          <div class="telemetry-gauge-bar-outer">
            <div class="telemetry-gauge-bar-inner" style="width: 96%;"></div>
          </div>
        </div>

        <div class="telemetry-gauge-wrap" style="margin-top:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
            <span>Pure Rain Aquifer Hydration</span>
            <span style="color:var(--color-primary);">98% (Natural Moisture)</span>
          </div>
          <div class="telemetry-gauge-bar-outer">
            <div class="telemetry-gauge-bar-inner" style="width: 98%;"></div>
          </div>
        </div>

        <div class="telemetry-gauge-wrap" style="margin-top:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
            <span>Zero-Spray Sowing Index</span>
            <span style="color:var(--color-primary);">100% (Pesticide Free)</span>
          </div>
          <div class="telemetry-gauge-bar-outer">
            <div class="telemetry-gauge-bar-inner" style="width: 100%;"></div>
          </div>
        </div>

        <div style="margin-top:16px; border-top:1px solid rgba(170, 204, 145, 0.25); padding-top:12px; display:grid; grid-template-columns: 1fr 1fr; gap:12px; font-size:0.85rem; font-weight:600;">
          <div>📍 Origin: <span style="font-weight:700; color:var(--color-primary);">${p.origin}</span></div>
          <div>🍃 Sowing Diet: <span style="font-weight:700; color:var(--color-primary);">${p.diet}</span></div>
        </div>
      </div>

      <!-- Action buttons -->
      <div style="display:flex; gap:12px;">
        <button class="btn btn-primary btn-tactile-3d btn-tactile-primary" id="modal-add-to-basket-btn" style="flex-grow:1; padding:12px 20px; font-size:0.85rem;">Add To Order Basket</button>
        <button class="btn btn-secondary btn-tactile-3d btn-tactile-secondary" id="modal-close-btn-bottom" style="padding:12px 20px; font-size:0.85rem;">Close Sourcing</button>
      </div>
    </div>
  `;

  modal.classList.add('open');

  // Parallax Mouse coordinates listening on modal image container
  const imgContainer = modalContent.querySelector('#prod-modal-img-container');
  const img = modalContent.querySelector('#prod-modal-img');
  if (imgContainer && img) {
    imgContainer.addEventListener('mousemove', (e) => {
      const rect = imgContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;

      const dx = (x / w - 0.5) * 20; // max shift 10px
      const dy = (y / h - 0.5) * 20;

      img.style.transform = `scale(1.08) translate3d(${dx}px, ${dy}px, 0)`;
    });

    imgContainer.addEventListener('mouseleave', () => {
      img.style.transform = 'scale(1.05) translate3d(0, 0, 0)';
    });
  }

  const closeBtn = modalContent.querySelector('#close-prod-modal');
  const closeBtnBottom = modalContent.querySelector('#modal-close-btn-bottom');
  const addBtn = modalContent.querySelector('#modal-add-to-basket-btn');
  const farmerLink = modalContent.querySelector('#modal-farmer-link');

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

  // Sourcing farmer trace navigation click
  if (farmerLink) {
    farmerLink.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
      
      // Toggle to Farmers tab
      currentTab = 'farmers';
      farmersActiveTab = 'growers';
      
      // Update nav link active states
      document.querySelectorAll('[data-tab]').forEach(nav => {
        if (nav.getAttribute('data-tab') === 'farmers') {
          nav.classList.add('active');
        } else {
          nav.classList.remove('active');
        }
      });
      
      renderApp();
      openFarmerProfileModal(grower.id);
      
      setTimeout(() => {
        const modalScroll = document.querySelector('#product-modal-content');
        if (modalScroll) modalScroll.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 300);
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
            <img class="comment-avatar" src="${getProxyImageUrl('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80')}" alt="Your Avatar">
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
        avatar: getProxyImageUrl('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'),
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
// --- PRELOAD HERO IMAGE SEQUENCE ---
const HERO_FRAMES_COUNT = 40;
const heroImages = [];
let heroImagesLoaded = false;

function preloadHeroImages() {
  let loadedCount = 0;
  for (let i = 1; i <= HERO_FRAMES_COUNT; i++) {
    const img = new Image();
    const frameNum = String(i).padStart(3, '0');
    img.src = `/hero-image/video1/ezgif-frame-${frameNum}.jpg`;
    img.onload = () => {
      loadedCount++;
      if (loadedCount === HERO_FRAMES_COUNT) {
        heroImagesLoaded = true;
      }
    };
    img.onerror = () => {
      loadedCount++;
      if (loadedCount === HERO_FRAMES_COUNT) {
        heroImagesLoaded = true;
      }
    };
    heroImages.push(img);
  }
}

// Start preloading immediately
preloadHeroImages();

function initHeroAnimation() {
  const container = document.querySelector('.scroll-expand-container');
  if (!container) return;

  // --- MOBILE: skip all scroll/canvas animation ---
  if (window.innerWidth <= 768) {
    // Show the content overlay statically so the hero is readable
    const content = container.querySelector('.scroll-expand-content');
    const card = container.querySelector('.scroll-expand-card');
    const mediaOverlay = container.querySelector('.scroll-expand-media-overlay');
    const bg = container.querySelector('.scroll-expand-bg');
    if (content) {
      content.style.opacity = '1';
      content.style.pointerEvents = 'auto';
      content.style.transform = 'translateY(0)';
    }
    if (card) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      card.style.width = `${vw}px`;
      card.style.height = `${vh}px`;
      card.style.borderRadius = '0';
    }
    if (mediaOverlay) mediaOverlay.style.opacity = '0';
    if (bg) bg.style.opacity = '0';
    return; // no scroll listeners, no rAF
  }

  const sticky = container.querySelector('.scroll-expand-sticky');
  const bg = container.querySelector('.scroll-expand-bg');
  const titleLeft = container.querySelector('.scroll-expand-title-left');
  const titleRight = container.querySelector('.scroll-expand-title-right');
  const card = container.querySelector('.scroll-expand-card');
  const mediaOverlay = container.querySelector('.scroll-expand-media-overlay');
  const content = container.querySelector('.scroll-expand-content');

  let ticking = false;
  let currentFrameIndex = 0;
  let targetFrameIndex = 0;
  let animationFrameId = null;
  let lastDrawnIndex = -1;

  function renderCanvas() {
    if (currentTab !== 'home') return;
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) {
      animationFrameId = requestAnimationFrame(renderCanvas);
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      animationFrameId = requestAnimationFrame(renderCanvas);
      return;
    }

    // Set logical coordinate resolution to match image resolution once, instead of continuously resizing in JS
    if (heroImages[0] && heroImages[0].complete) {
      const firstImg = heroImages[0];
      const imgW = firstImg.naturalWidth || 1280;
      const imgH = firstImg.naturalHeight || 720;
      if (canvas.width !== imgW || canvas.height !== imgH) {
        canvas.width = imgW;
        canvas.height = imgH;
      }
    }

    // Lerp the frame index for smooth transition
    const diff = targetFrameIndex - currentFrameIndex;
    if (Math.abs(diff) > 0.01) {
      currentFrameIndex += diff * 0.08; // smoother, slightly slower easing factor
    } else {
      currentFrameIndex = targetFrameIndex;
    }

    const frameToDraw = Math.round(currentFrameIndex);

    if (frameToDraw !== lastDrawnIndex && heroImages[frameToDraw] && heroImages[frameToDraw].complete) {
      const img = heroImages[frameToDraw];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnIndex = frameToDraw;
    }

    animationFrameId = requestAnimationFrame(renderCanvas);
  }

  function updateHero() {
    if (currentTab !== 'home') return;
    const rect = container.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalScrollDist = container.offsetHeight - viewportHeight;

    let progress = 0;
    if (rect.top <= 0) {
      progress = Math.min(Math.max(-rect.top / totalScrollDist, 0), 1);
    }

    // Calculate which image frame matches current scroll progress
    targetFrameIndex = Math.min(
      Math.floor(progress * (HERO_FRAMES_COUNT - 1)),
      HERO_FRAMES_COUNT - 1
    );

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
  animationFrameId = requestAnimationFrame(renderCanvas);

  window.currentHeroCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  };
}

function initHomeInteractiveFeatures() {
  console.log("Initializing Home Page Interactive Features...");

  // 1. Generic 3D Tilt Helper
  const tiltCards = document.querySelectorAll('.category-card-3d, .carousel-card-3d, .promise-card-3d, .testimonial-card-3d');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      
      const glow = card.querySelector('.card-3d-glow');
      if (glow) {
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      const glow = card.querySelector('.card-3d-glow');
      if (glow) glow.style.background = '';
    });
  });

  // 2. Trust HUD popups logic
  const trustItems = document.querySelectorAll('[data-trust-popup]');
  trustItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const popupId = 'trust-popup-' + item.getAttribute('data-trust-popup');
      
      // Close all trust popups
      document.querySelectorAll('.trust-hud-popup').forEach(p => p.classList.remove('active'));
      
      const popup = document.getElementById(popupId);
      if (popup) {
        popup.classList.add('active');
      }
    });
  });

  // Close buttons on trust popups
  document.querySelectorAll('.trust-hud-popup .trust-popup-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.closest('.trust-hud-popup').classList.remove('active');
    });
  });

  // 3. 3D Weekly Box Live Builder Logic
  const builderState = {
    tier: 'family',
    items: []
  };

  const builderPrices = {
    family: 49.99,
    single: 29.99,
    fitness: 39.99,
    student: 19.99
  };

  function updateBuilderPriceHUD() {
    const base = builderPrices[builderState.tier];
    // Add $1.50 per custom items packed
    const total = base + (builderState.items.length * 1.50);
    const priceDisplay = document.getElementById('builder-hud-price');
    if (priceDisplay) {
      priceDisplay.textContent = `$${total.toFixed(2)}`;
    }
  }

  // Handle Box Tier selections
  const builderTiers = document.querySelectorAll('[data-builder-tier]');
  builderTiers.forEach(btn => {
    btn.addEventListener('click', () => {
      builderTiers.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      builderState.tier = btn.getAttribute('data-builder-tier');
      updateBuilderPriceHUD();
    });
  });

  // Handle Packing Produce Selection clicks (items dropping in 3D crate)
  const addFruitButtons = document.querySelectorAll('[data-add-fruit]');
  const crateItemsHolder = document.getElementById('crate-items-holder');

  addFruitButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const fruitEmoji = btn.getAttribute('data-add-fruit');
      
      // If fruit is already added, remove it from selection
      const existIndex = builderState.items.indexOf(fruitEmoji);
      if (existIndex > -1) {
        builderState.items.splice(existIndex, 1);
        btn.classList.remove('selected');
        
        // Remove from 3D crate DOM
        const targetElement = crateItemsHolder.querySelector(`[data-crate-fruit="${fruitEmoji}"]`);
        if (targetElement) targetElement.remove();
        
        updateBuilderPriceHUD();
      } else {
        // Limit to max 5 items
        if (builderState.items.length >= 5) {
          alert("Maximum 5 items can be packed inside this weekly box harvest selection!");
          return;
        }
        
        builderState.items.push(fruitEmoji);
        btn.classList.add('selected');

        // Create dropped item emoji with dynamic bounce animation
        const dropEl = document.createElement('span');
        const posIndex = builderState.items.length - 1;
        dropEl.className = `dropped-fruit fruit-pos-${posIndex} active`;
        dropEl.setAttribute('data-crate-fruit', fruitEmoji);
        dropEl.textContent = fruitEmoji;
        
        if (crateItemsHolder) {
          crateItemsHolder.appendChild(dropEl);
        }

        updateBuilderPriceHUD();
      }
    });
  });

  // Subscribe & Add Crate to Basket
  const builderAddCartBtn = document.getElementById('builder-add-cart-btn');
  if (builderAddCartBtn) {
    builderAddCartBtn.addEventListener('click', () => {
      const base = builderPrices[builderState.tier];
      const price = base + (builderState.items.length * 1.50);
      const boxName = `${builderState.tier.charAt(0).toUpperCase() + builderState.tier.slice(1)} Custom Box`;
      
      const contentsStr = builderState.items.length > 0 ? builderState.items.join(', ') : 'Fresh seasonal harvest';
      
      addToBasket({
        id: `box-custom-${builderState.tier}-${Date.now()}`,
        name: boxName,
        price: price,
        unit: `Custom Box (${contentsStr})`
      });

      const successArea = document.getElementById('builder-success-msg');
      if (successArea) {
        successArea.innerHTML = `
          <div class="success-msg" style="padding: 10px; border-radius:6px; background-color: var(--color-primary-light); color: var(--color-primary); font-weight:600; font-size:0.85rem;">
            Successfully subscribed! Added ${boxName} with contents [${contentsStr}] to basket.
          </div>
        `;
        // Clear success message
        setTimeout(() => { successArea.innerHTML = ''; }, 5000);
      }

      // Reset Builder Crate Selection
      builderState.items = [];
      addFruitButtons.forEach(b => b.classList.remove('selected'));
      if (crateItemsHolder) crateItemsHolder.innerHTML = '';
      updateBuilderPriceHUD();
    });
  }

  // 4. 3D Fresh Harvest Carousel slider
  const carouselViewport = document.getElementById('harvest-carousel-viewport');
  const prevBtn = document.querySelector('.carousel-nav-prev');
  const nextBtn = document.querySelector('.carousel-nav-next');
  
  if (carouselViewport) {
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        carouselViewport.scrollBy({ left: -314, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        carouselViewport.scrollBy({ left: 314, behavior: 'smooth' });
      });
    }

    // Modal triggers on clicking carousel cards
    document.querySelectorAll('.carousel-card-3d').forEach(card => {
      card.addEventListener('click', (e) => {
        // If they click the Buy/Add button, handle adding, not the modal
        const buyBtn = e.target.closest('.carousel-buy-btn');
        if (buyBtn) {
          e.stopPropagation();
          const prodId = parseInt(buyBtn.getAttribute('data-buy-id'));
          const p = PRODUCTS.find(prod => prod.id === prodId);
          if (p) {
            addToBasket(p);
            buyBtn.textContent = 'Added ✔';
            buyBtn.style.backgroundColor = 'var(--color-secondary)';
            buyBtn.style.color = '#fff';
            setTimeout(() => {
              buyBtn.textContent = 'Add';
              buyBtn.style.backgroundColor = '';
              buyBtn.style.color = '';
            }, 1500);
          }
          return;
        }

        // Open details modal
        const prodId = parseInt(card.getAttribute('data-prod-id'));
        if (prodId) {
          openProductModal(prodId);
        }
      });
    });
  }

  // 5. Holographic HUD AI Chatbot Terminal Typewriter & selection
  const terminalMessages = document.getElementById('chatbot-terminal-messages');
  const typingIndicator = document.getElementById('terminal-typing-indicator');
  const terminalQBtns = document.querySelectorAll('[data-terminal-q]');

  terminalQBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qType = btn.getAttribute('data-terminal-q');
      let userQ = '';
      let aiAns = '';

      if (qType === 'delivery') {
        userQ = 'Where do you deliver?';
        aiAns = 'We deliver Monday through Saturday, from 7AM to 7PM, covering all central metro areas and adjacent suburbs. Input your ZIP code in our calculator or checkout to verify.';
      } else if (qType === 'organic') {
        userQ = 'Are your products organic?';
        aiAns = 'Yes, 100%! All farm partners grow crops strictly in accordance with organic practices. Soil ratings and audits are fully recorded in our sourcing registry.';
      } else if (qType === 'fresh') {
        userQ = 'What is your freshness guarantee?';
        aiAns = 'Our freshness policy covers refunds or replacements if any fruit, vegetable, or dairy option does not arrive crisp and perfect. Contact support within 24 hours of delivery.';
      }

      // Add User question bubble
      if (terminalMessages) {
        terminalMessages.innerHTML += `
          <div class="chat-bubble-user">${userQ}</div>
        `;
        terminalMessages.scrollTop = terminalMessages.scrollHeight;

        // Show typing indicator
        if (typingIndicator) typingIndicator.classList.add('active');

        // Delay AI response to simulate typing
        setTimeout(() => {
          if (typingIndicator) typingIndicator.classList.remove('active');
          if (terminalMessages) {
            terminalMessages.innerHTML += `
              <div class="chat-bubble-ai">${aiAns}</div>
            `;
            terminalMessages.scrollTop = terminalMessages.scrollHeight;
          }
        }, 1200);
      }
    });
  });

  // 6. Sourcing Path Milestone Hover / clicks
  const milestones = document.querySelectorAll('.route-milestone-node');
  const routeLineFill = document.getElementById('route-line-fill');
  const journeyHUDs = document.querySelectorAll('.route-journey-hud');

  milestones.forEach(node => {
    node.addEventListener('mouseenter', () => {
      const step = parseInt(node.getAttribute('data-route-step'));
      
      // Update line fill
      const percent = (step - 1) * 33.3;
      if (routeLineFill) routeLineFill.style.width = `${percent}%`;

      // Update completed nodes
      milestones.forEach(n => {
        const nStep = parseInt(n.getAttribute('data-route-step'));
        if (nStep <= step) {
          n.classList.add('completed');
        } else {
          n.classList.remove('completed');
        }
      });

      // Update Journey details card HUD
      journeyHUDs.forEach(hud => hud.classList.remove('active'));
      const targetHUD = document.getElementById('journey-hud-' + step);
      if (targetHUD) targetHUD.classList.add('active');
    });
  });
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
