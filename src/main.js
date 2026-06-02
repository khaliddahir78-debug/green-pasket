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
  {
    id: 1,
    title: 'How to Start Eating Organic Without Overspending',
    tag: 'Budget Tips',
    time: '4 min read',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    summary: 'Eating clean does not have to be expensive. Learn how seasonal selections and planning save budgets.',
    paragraphs: [
      'Choosing organic food is a powerful step toward clean eating and supporting sustainable agriculture. However, many shoppers assume that certified organic groceries are out of their price range. The secret to healthy food delivery without high costs lies in smart shopping strategies.',
      'First, focus on buying seasonal organic fruits and organic vegetables. When farms have a surplus of seasonal produce, prices drop significantly. Opting for a weekly organic box is a great way to let local farmers decide what is fresh and affordable each week.',
      'Second, build your meals around organic pantry staples. Grains like brown rice and oats, alongside lentils and chickpeas, offer low-cost, nutrient-dense protein bases. Combining these staples with fresh local greens helps keep family organic boxes highly economical.',
      'Finally, use our smart shopping assistant to receive personalized grocery recommendations. By planning your weekly purchases and utilizing demand forecasting discounts, you can enjoy a consistent freshness guarantee while staying within your budget.'
    ]
  },
  {
    id: 2,
    title: 'What Should Be Inside a Weekly Organic Food Box?',
    tag: 'Subscription Guides',
    time: '5 min read',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    summary: 'Understanding the anatomy of a balanced seasonal produce box for families and fitness goals.',
    paragraphs: [
      'A weekly organic box is more than just a grocery delivery; it is a carefully planned selection of nutrition. A balanced box ensures you receive organic food variety while preventing household waste.',
      'A premium box should contain roughly 60% fresh vegetables and greens, 20% seasonal fruits, and 20% healthy snacks or pantry essentials. Leafy greens like baby spinach should be used early in the week, while root crops like carrots can wait.',
      'For fitness enthusiasts, the box should feature high-protein options. Our fitness protein box adds mixed nuts and organic seeds to aid muscle recovery. Meanwhile, a student healthy food box focuses on quick-cooking vegetables and easy oats.',
      'Our smart meal planner makes it simple to integrate these ingredients. Suggestions are adjusted dynamically to match seasonal farm yields, giving you a transparent sourcing journey from farm to kitchen.'
    ]
  },
  {
    id: 3,
    title: 'Seasonal Organic Vegetables: What to Buy This Month',
    tag: 'Seasonal Eating',
    time: '3 min read',
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80',
    summary: 'Discover the peak harvest fresh produce available right now from our farm partners.',
    paragraphs: [
      'Eating in harmony with the seasons ensures the highest nutritional value and the best flavor. Certified organic food tastes best when harvested at natural maturity, without chemical preservatives or forcing agents.',
      'This month, local farmers are harvesting crisp carrots, baby spinach, and organic broccoli. These greens are packed with vitamin C and active antioxidants, offering excellent support for seasonal immunity.',
      'For warmer climates, organic tomatoes and cucumbers are ripening on the vines. Integrating these into raw salads or simple organic meal kits makes preparation easy and delicious.',
      'Keep an eye on our freshness alerts. When our partners report a fresh harvest, our inventory freshness system updates the shop catalog instantly, making sure the highest quality produce is dispatched to your door.'
    ]
  },
  {
    id: 4,
    title: 'Organic Food vs. Regular Food: What Customers Should Know',
    tag: 'Organic Science',
    time: '6 min read',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80',
    summary: 'Demystifying organic certification, transparent sourcing, and sustainable packaging.',
    paragraphs: [
      'The debate between organic and conventional groceries involves more than just nutrition. It touches on soil health, farm biodiversity, pesticide exposure, and environmental sustainability.',
      'Certified organic food is grown without synthetic fertilizers, chemical pesticides, or genetic modifications. This means the soil is nourished with compost, cover crops, and natural biological controls.',
      'Transparent sourcing is critical. Knowing the exact farm behind your apples guarantees that the organic standards are fully verified. At GreenBasket, we maintain active links to our partners, showing their certificates and stories.',
      'Furthermore, our eco-friendly, sustainable packaging ensures that your healthy food delivery does not leave a trail of plastic waste. Making the switch protects both your family and the planet.'
    ]
  },
  {
    id: 5,
    title: '5 Easy Organic Meal Ideas for Busy Students',
    tag: 'Student Healthy Foods',
    time: '4 min read',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    summary: 'Quick, nutritious meal suggestions using affordable organic groceries and meal kits.',
    paragraphs: [
      'College life is fast, and budget limits often push students toward low-quality fast food. However, student healthy food choices are simple to prepare when using basic organic meal kits.',
      'Idea 1: Savory Lentil Bowls. Simmer green lentils with carrots and tomato sauce. Serve over brown rice for a complete, protein-packed vegetarian dinner.',
      'Idea 2: Oatmeal Fruit Cups. Boil rolled oats with almond milk, topped with sliced bananas and raw wildflower honey for a quick morning start.',
      'Idea 3: Veggie Stir Fry. Toss sliced cucumbers, tomatoes, and broccoli in a pan with organic pasta and olive oil. Healthy cooking in under 15 minutes.',
      'Use our smart shopping assistant to receive personalized recommendations based on student budgets. Healthy food delivery keeps your kitchen stocked with clean choices.'
    ]
  },
  {
    id: 6,
    title: 'How We Choose Our Farm Partners',
    tag: 'Sourcing Standards',
    time: '5 min read',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80',
    summary: 'A look inside our strict audit process for local growers, soils, and sustainable packaging.',
    paragraphs: [
      'At GreenBasket, we do not buy from mystery warehouses. We believe organic food should be transparent, which is why we hold our suppliers to strict quality standards.',
      'Every local farmer in our network undergoes detailed soil and water testing. We verify that no prohibited chemicals have touched the fields for at least three years before offering their harvest.',
      'We also prioritize sustainable packaging models and carbon-neutral transit. Our eco-friendly crates and delivery route assistance help reduce fuel emissions on every shipment.',
      'Choosing GreenBasket supports local growers who care about soil health and biodiversity. It is a partnership that keeps your food fresh and our environment clean.'
    ]
  }
];

const FARMERS = [
  { id: 1, name: 'Green Valley Farm', location: 'Green Valley, Local County', type: 'Leafy Greens & Roots', cert: 'USDA Certified Organic', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80', story: 'Led by the Miller family, Green Valley has practiced soil-regeneration farming for over 25 years. They supply our organic spinach, baby greens, and root carrots.' },
  { id: 2, name: 'Sunroot Organic Fields', location: 'Sunny Hills, Local Region', type: 'Seasonal Fresh Fruits', cert: 'USDA & State Certified', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80', story: 'Specialists in heirloom apples, seasonal berries, and strawberries. Sunroot relies on natural crop rotation and ladybugs for natural pest control.' },
  { id: 3, name: 'Pure Harvest Garden', location: 'Highland Valley', type: 'Organic Herbs & Honey', cert: 'Certified Bee-Friendly', image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80', story: 'Pure Harvest provides raw honeycomb wildflower honey. Their hives sit surrounded by pesticide-free organic lavender and clover fields.' },
  { id: 4, name: 'EcoDairy Cooperative', location: 'East Meadow Lands', type: 'Dairy Alternatives', cert: 'Certified Organic Network', image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80', story: 'A small cooperative of local dairy-free producers who extract fresh almond and oat milks, avoiding all artificial thickening agents.' }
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
let subscriptionConfig = {
  tier: 'family',
  frequency: 'weekly',
  diet: 'vegetarian',
  day: 'Saturday',
  size: 'Medium'
};
let selectedProductForModal = null;
let selectedArticleForModal = null;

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
        <!-- NEW CINEMATIC INTRO HERO -->
        <div class="cinematic-intro">
          <div class="cinematic-spotlight"></div>
          <div class="cinematic-content">
            <span class="cinematic-label">GREENBASKET ORGANIC</span>
            <div class="cinematic-hero-wrapper">
              <div class="cinematic-image-container">
                <img src="/hero-basket.png" alt="Fresh organic produce basket — apples, carrots, spinach, tomatoes and more from our farm partners" class="cinematic-image">
                <div class="cinematic-gradient-overlay"></div>
              </div>
              <h1 class="cinematic-title">Crafted for Those<br>Who Choose Fresh</h1>
            </div>
            <p class="cinematic-subtitle">Organic food with taste, trust, and smarter daily choices.</p>
            <div class="cinematic-cta-wrapper">
              <button class="cinematic-btn" id="cinematic-shop-cta">Explore Organic Collection</button>
            </div>
            <button class="cinematic-scroll-indicator" id="cinematic-scroll-btn" aria-label="Scroll down to home section">
              <span class="cinematic-scroll-text">SCROLL</span>
              <span class="cinematic-scroll-arrow">↓</span>
            </button>
          </div>
        </div>

        <!-- HERO: forced light palette — cream-to-sage gradient, never dark -->
        <div class="hero-section" style="background: linear-gradient(135deg, #E9F2E3 0%, #F7F8F4 55%, #FFFFFF 100%); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); border: 1px solid #DDE5D8; box-shadow: 0 4px 24px rgba(1,45,26,0.07); margin-bottom: var(--spacing-xxl); align-items: center;">
          <div class="hero-content" style="display: flex; flex-direction: column; align-items: flex-start; text-align: left;">
            <div class="hero-eyebrow" style="background-color: #012D1A; color: #FFFFFF; display: inline-block; padding: 6px 14px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; margin-bottom: var(--spacing-md); letter-spacing: 0.05em;">
              Certified Organic &bull; Local Farm Delivery
            </div>
            <h1 class="hero-title" style="font-size: 3rem; color: #012D1A; line-height: 1.15; margin-bottom: var(--spacing-md); font-family: var(--font-headings);">Fresh organic food delivered to your door</h1>
            <p class="hero-subtitle" style="font-size: 1.1rem; color: #1C2520; margin-bottom: var(--spacing-xl); line-height: 1.6; font-family: var(--font-body);">Shop certified organic groceries, seasonal farm products, and healthy weekly boxes selected for your lifestyle.</p>
            <div class="hero-ctas" style="display: flex; gap: var(--spacing-md); margin-bottom: var(--spacing-xl); width: 100%; max-width: 480px;">
              <button class="btn btn-primary" data-tab="shop" style="flex: 1; padding: 14px 24px; font-size: 0.95rem; background-color: #012D1A; color: #FFFFFF;">Shop Organic Products</button>
              <button class="btn btn-secondary" data-tab="subscriptions" style="flex: 1; padding: 14px 24px; font-size: 0.95rem; background-color: #FFFFFF; color: #012D1A; border: 2px solid #012D1A;">Build My Weekly Box</button>
            </div>
            
            <div class="hero-trust-bar" style="display: flex; flex-wrap: wrap; gap: 12px; border-top: 1px solid #DDE5D8; padding-top: var(--spacing-md); width: 100%; max-width: 480px;">
              <span style="font-size: 0.8rem; color: #707778; font-weight: 600;">✓ Certified Organic</span>
              <span style="font-size: 0.8rem; color: #707778; font-weight: 600;">✓ Local Farms</span>
              <span style="font-size: 0.8rem; color: #707778; font-weight: 600;">✓ Freshness Guarantee</span>
              <span style="font-size: 0.8rem; color: #707778; font-weight: 600;">✓ Secure Payment</span>
            </div>
          </div>
          
          <div class="hero-image-container" style="display: flex; flex-direction: column; align-items: center; position: relative; width: 100%;">
            <!-- Premium organic basket image — mixed fresh produce, high quality photography -->
            <div class="hero-card-img-wrapper" style="width: 100%; max-width: 460px; height: 340px; border-radius: var(--border-radius-md); overflow: hidden; box-shadow: 0 12px 40px rgba(1,45,26,0.14); border: 3px solid #FFFFFF; background-color: #F4F6F1;">
              <img src="/hero-basket.png"
                   onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80';"
                   alt="Fresh organic produce basket — apples, carrots, spinach, tomatoes and more from our farm partners"
                   style="width: 100%; height: 100%; object-fit: cover; object-position: center;">
            </div>
            
            <!-- Floating info badges — white bg, dark green text, readable -->
            <div class="hero-floating-badges" style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; justify-content: center; width: 100%; max-width: 460px;">
              <span style="background-color: #FFFFFF; border: 1px solid #DDE5D8; padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; color: #012D1A; box-shadow: 0 2px 8px rgba(1,45,26,0.08);">✨ 38+ Organic Products</span>
              <span style="background-color: #FFFFFF; border: 1px solid #DDE5D8; padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; color: #012D1A; box-shadow: 0 2px 8px rgba(1,45,26,0.08);">📦 Weekly Boxes</span>
              <span style="background-color: #FFFFFF; border: 1px solid #DDE5D8; padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; color: #012D1A; box-shadow: 0 2px 8px rgba(1,45,26,0.08);">🤖 AI Meal Planner</span>
              <span style="background-color: #FFFFFF; border: 1px solid #DDE5D8; padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; color: #012D1A; box-shadow: 0 2px 8px rgba(1,45,26,0.08);">🥦 Freshness Guarantee</span>
            </div>
          </div>
        </div>

        <div class="trust-bar">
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
          <div class="category-card" data-category-filter="Fresh Produce">
            <div class="category-card-icon">🥦</div>
            <h3>Fresh Produce</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Organic fresh crops.</p>
          </div>
          <div class="category-card" data-category-filter="Organic Pantry">
            <div class="category-card-icon">🍯</div>
            <h3>Organic Pantry</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Everyday baking & grains.</p>
          </div>
          <div class="category-card" data-category-filter="Dairy Alternatives">
            <div class="category-card-icon">🥛</div>
            <h3>Dairy Alternatives</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Milk & yogurt options.</p>
          </div>
          <div class="category-card" data-category-filter="Healthy Snacks">
            <div class="category-card-icon">🥜</div>
            <h3>Healthy Snacks</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Guilt-free nut bars.</p>
          </div>
          <div class="category-card" data-category-filter="Meal Kits">
            <div class="category-card-icon">🥗</div>
            <h3>Meal Kits</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Simple organic recipe kits.</p>
          </div>
          <div class="category-card" data-category-filter="Weekly Boxes">
            <div class="category-card-icon">📦</div>
            <h3>Weekly Boxes</h3>
            <p style="font-size: 0.8rem; margin-top: 4px;">Pre-planned weekly boxes.</p>
          </div>
        </div>

        <!-- AI FEATURE BLOCK -->
        <div class="ai-feature-block">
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
        <div class="sourcing-block">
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
        <div class="section-header">
          <h2>Meet Our Local Farmers & Suppliers</h2>
          <p>We believe organic food should be transparent. That is why we highlight where products come from, how they are sourced, and why each supplier fits our quality standards.</p>
        </div>

        <div class="farmers-grid" id="farmers-grid-area">
          <!-- Rendered via JS -->
        </div>

        <div class="farm-standards">
          <div class="standard-card">
            <h3>Sourcing & Organic Standards</h3>
            <p>Every farm partner undergoes rigorous checks to confirm pesticide-free growing, compost enrichment practices, and local water sustainability. Certified organic criteria are monitored through quarterly visits.</p>
          </div>
          <div class="standard-card">
            <h3>Eco-Friendly Packaging</h3>
            <p>Our commitment extends beyond farming. We deliver all items in 100% biodegradable or reusable bags. Zero plastic waste, reusable container pick-up, and carbon-neutral transit routes are core elements of our local deliveries.</p>
          </div>
        </div>
      </section>

      <!-- 6. ABOUT US PAGE -->
      <section id="about-page" class="page-section ${currentTab === 'about' ? 'active' : ''}">
        <div class="section-header">
          <h2>About GreenBasket Organic</h2>
          <p>Learn more about our mission to make healthy organic products accessible and transparent for every family.</p>
        </div>

        <div class="sourcing-block">
          <div class="sourcing-text">
            <h3>Our Journey</h3>
            <p>GreenBasket Organic was created for people who want healthy food without confusion. We connect customers with selected organic products, trusted suppliers, and simple weekly food solutions. Our goal is to make organic shopping easier, more transparent, and more affordable for everyday life.</p>
            <p>Why choose us? We focus on real organic quality, transparent sourcing, fresh seasonal products, flexible subscription boxes, and smart recommendations that help customers choose better food with less effort.</p>
          </div>
          <div class="sourcing-graphic" style="text-align: center;">
            <span style="font-size: 90px;">🥗</span>
          </div>
        </div>

        <div class="ai-showcase-grid" style="margin-top: var(--spacing-xxl);">
          <div class="ai-showcase-card">
            <h4>Quality Promise</h4>
            <p>100% certified organic products. If a farm product fails our strict testing, it never reaches your basket.</p>
          </div>
          <div class="ai-showcase-card">
            <h4>Transparent Sourcing</h4>
            <p>No mystery suppliers. We publish detailed cards on every partner orchard and farm in our network.</p>
          </div>
          <div class="ai-showcase-card">
            <h4>Local Delivery & Support</h4>
            <p>Flexible schedules, carbon-neutral routes, and friendly local service from drivers who know your community.</p>
          </div>
        </div>
      </section>

      <!-- 7. BLOG PAGE -->
      <section id="blog-page" class="page-section ${currentTab === 'blog' ? 'active' : ''}">
        <div class="section-header">
          <h2>Healthy Living & Organic Food Blog</h2>
          <p>Tips, recipes, and insights to help you start eating organic and support local sustainable farming.</p>
        </div>

        <div class="blog-grid" id="blog-grid-area">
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
          <div class="ai-showcase-card">
            <div class="ai-showcase-icon">🛒</div>
            <h4>Smart Recommendations</h4>
            <p>Suggestions help customers find useful products faster based on diet preferences and seasonal organic fruits or vegetables.</p>
          </div>
          <div class="ai-showcase-card">
            <div class="ai-showcase-icon">🍽️</div>
            <h4>AI Meal Planner</h4>
            <p>Our personalized meal planner helps healthy eating feel simpler and builds personalized groceries suggestions.</p>
          </div>
          <div class="ai-showcase-card">
            <div class="ai-showcase-icon">💬</div>
            <h4>Chatbot FAQ</h4>
            <p>Chatbot answers delivery, product, subscription, and return questions immediately to assist shoppers.</p>
          </div>
          <div class="ai-showcase-card">
            <div class="ai-showcase-icon">📈</div>
            <h4>Demand Forecasting</h4>
            <p>Forecasts product demand by season and customer behaviors to help reduce food waste across our local farms network.</p>
          </div>
          <div class="ai-showcase-card">
            <div class="ai-showcase-icon">⏰</div>
            <h4>Freshness Alerts</h4>
            <p>Automated inventory alerts notify packers before fresh produce expires to protect organic food quality.</p>
          </div>
          <div class="ai-showcase-card">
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
}

function attachEventListeners() {
  // Navigation tabs switching
  document.querySelectorAll('[data-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      const tab = btn.getAttribute('data-tab');
      currentTab = tab;
      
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
        renderFarmersList();
      } else if (tab === 'blog') {
        renderBlogList();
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

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">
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
}

// --- RENDER FARMERS ---
function renderFarmersList() {
  const farmersGrid = document.querySelector('#farmers-grid-area');
  if (!farmersGrid) return;
  farmersGrid.innerHTML = FARMERS.map(farmer => `
    <div class="farmer-card">
      <div class="farmer-img-area">
        <img class="farmer-img" src="${farmer.image}" alt="${farmer.name}">
      </div>
      <div class="farmer-content">
        <span class="farmer-location">${farmer.location} &bull; ${farmer.cert}</span>
        <h3>${farmer.name}</h3>
        <p style="font-weight:600; color:var(--color-primary); font-size:0.9rem; margin-bottom:8px;">Focus: ${farmer.type}</p>
        <p>${farmer.story}</p>
      </div>
    </div>
  `).join('');
}

// --- RENDER BLOG ARTICLES ---
function renderBlogList() {
  const grid = document.querySelector('#blog-grid-area');
  if (!grid) return;
  grid.innerHTML = ARTICLES.map(article => `
    <article class="blog-card" data-article-id="${article.id}">
      <div class="blog-img-area">
        <img class="blog-img" src="${article.image}" alt="${article.title}">
      </div>
      <div class="blog-content">
        <div class="blog-tag-meta">
          <span>${article.tag}</span>
          <span style="color:var(--color-text-muted);">${article.time}</span>
        </div>
        <h3>${article.title}</h3>
        <p>${article.summary}</p>
      </div>
    </article>
  `).join('');

  ARTICLES.forEach(a => {
    const card = grid.querySelector(`[data-article-id="${a.id}"]`);
    if (card) {
      card.addEventListener('click', () => {
        openArticleModal(a.id);
      });
    }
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
  
  modalContent.innerHTML = `
    <button class="modal-close-btn" aria-label="Close modal" id="close-art-modal">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="modal-img-area">
      <img src="${a.image}" alt="${a.title}">
    </div>
    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
      <span style="font-size:0.75rem; text-transform:uppercase; font-weight:700; color:var(--color-primary);">${a.tag}</span>
      <span style="font-size:0.8rem; color:var(--color-text-muted);">${a.time}</span>
    </div>
    <h2 style="font-size:1.85rem; line-height:1.25; margin-bottom:16px;">${a.title}</h2>
    <div style="font-size:0.95rem; line-height:1.6; display:flex; flex-direction:column; gap:12px;">
      ${a.paragraphs.map(p => `<p>${p}</p>`).join('')}
    </div>
    <div style="margin-top:24px; border-top:1px solid var(--color-border); padding-top:16px; display:flex; gap:12px; align-items:center; justify-content:space-between;">
      <button class="btn btn-primary" id="modal-art-shop-cta">Shop Organic Groceries</button>
      <button class="btn btn-secondary" id="modal-art-close-btn">Close Article</button>
    </div>
  `;

  modal.classList.add('open');

  const closeBtn = modalContent.querySelector('#close-art-modal');
  const closeBtnBottom = modalContent.querySelector('#modal-art-close-btn');
  const shopCta = modalContent.querySelector('#modal-art-shop-cta');

  const closeModal = () => modal.classList.remove('open');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);
  if (shopCta) {
    shopCta.addEventListener('click', () => {
      closeModal();
      currentTab = 'shop';
      renderApp();
      document.querySelector('#shop-page').classList.add('active');
    });
  }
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
