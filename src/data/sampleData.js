// Central seed data — the admin dashboard manages copies persisted in localStorage.
// For the future FastAPI + PostgreSQL phase, swap the context for API calls;
// shapes below are designed to map 1:1 to database rows.

export const CATEGORIES = [
  'Breakfast', 'Starters', 'Main Course', 'Burgers & Sandwiches',
  'Pizza', 'Desserts', 'Coffee & Beverages',
]

export const DIETARY_TYPES = ['Vegan', 'Gluten-Free', 'Non-Vegetarian']

const img = (id, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const seedDishes = [
  {
    id: 'd1', name: 'Truffle Shakshuka', category: 'Breakfast', price: 68,
    description: 'Slow-cooked heirloom tomatoes with organic eggs, black truffle shavings, whipped feta and toasted sourdough.',
    longDescription: 'Our signature breakfast reimagines the classic Levantine shakshuka with French indulgence. Heirloom tomatoes are slow-cooked for two hours with smoked paprika, then finished with farm eggs, generous black truffle shavings and a cloud of whipped feta. Served with house-baked sourdough.',
    ingredients: ['Heirloom tomatoes', 'Organic eggs', 'Black truffle', 'Whipped feta', 'Sourdough', 'Smoked paprika', 'Olive oil'],
    allergens: ['Eggs', 'Dairy', 'Gluten'],
    dietary: [],
    image: img('1515372128979-c67cbdcab2f4'),
    available: true, popular: true,
  },
  {
    id: 'd2', name: 'Truffle Mushroom Croissant', category: 'Breakfast', price: 52,
    description: 'Flaky butter croissant filled with sautéed wild mushrooms, truffle cream and gruyère.',
    longDescription: 'Baked fresh every morning, our croissants are laminated over three days with French butter. We fill them to order with wild mushrooms sautéed in thyme, a silky truffle cream and melted gruyère.',
    ingredients: ['Butter croissant', 'Wild mushrooms', 'Truffle cream', 'Gruyère', 'Thyme'],
    allergens: ['Gluten', 'Dairy'],
    dietary: [],
    image: img('1555504285651-4da9ec12e729'),
    available: true, popular: true,
  },
  {
    id: 'd3', name: 'Burrata & Heirloom Tomato', category: 'Starters', price: 58,
    description: 'Creamy Puglian burrata, heirloom tomatoes, basil oil and aged balsamic pearls.',
    longDescription: 'A celebration of simplicity. Air-shipped Puglian burrata over a medley of heirloom tomatoes, first-press basil oil, sea salt flakes and aged balsamic reduction, finished with basil cress.',
    ingredients: ['Burrata', 'Heirloom tomatoes', 'Basil oil', 'Aged balsamic', 'Sea salt'],
    allergens: ['Dairy'],
    dietary: ['Gluten-Free'],
    image: img('1608897033039-8894aef134d1'),
    available: true, popular: true,
  },
  {
    id: 'd4', name: 'Wagyu Sliders (3 pcs)', category: 'Starters', price: 84,
    description: 'Mini wagyu patties, caramelised onion, smoked cheddar and truffle mayo in brioche buns.',
    longDescription: 'Three miniature Australian wagyu patties grilled to medium, layered with slow-caramelised onions, smoked cheddar and our house truffle mayo, tucked into toasted mini brioche buns.',
    ingredients: ['Wagyu beef', 'Brioche buns', 'Smoked cheddar', 'Caramelised onion', 'Truffle mayo'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    dietary: ['Non-Vegetarian'],
    image: img('1550317138-10000687a72b'),
    available: true, popular: true,
  },
  {
    id: 'd5', name: 'Miso Black Cod', category: 'Main Course', price: 145,
    description: 'Nobu-style miso-marinated black cod, charred pak choi, yuzu beurre blanc.',
    longDescription: 'Black cod marinated for 72 hours in sweet saikyo miso, then broiled until caramelised. Served over charred baby pak choi with a bright yuzu beurre blanc and togarashi dust.',
    ingredients: ['Black cod', 'Saikyo miso', 'Pak choi', 'Yuzu', 'Butter', 'Togarashi'],
    allergens: ['Fish', 'Soy', 'Dairy'],
    dietary: ['Non-Vegetarian'],
    image: img('1467003909585-2f8a72700288'),
    available: true, popular: true,
  },
  {
    id: 'd6', name: 'Lamb Shank Tagine', category: 'Main Course', price: 128,
    description: 'Twelve-hour braised lamb shank, apricot, almond, saffron couscous.',
    longDescription: 'Emirati-inspired comfort at its finest. Lamb shank braised for twelve hours with apricots, toasted almonds and warm spices, served over fluffy saffron couscous with preserved lemon.',
    ingredients: ['Lamb shank', 'Apricots', 'Almonds', 'Saffron couscous', 'Preserved lemon', 'Ras el hanout'],
    allergens: ['Nuts', 'Gluten'],
    dietary: ['Non-Vegetarian'],
    image: img('1544025162-d76694265947'),
    available: true, popular: true,
  },
  {
    id: 'd7', name: 'The Amara Burger', category: 'Burgers & Sandwiches', price: 92,
    description: 'Prime beef patty, smoked turkey bacon, aged cheddar, rocket, secret sauce.',
    longDescription: 'Our house burger stacks a 200g prime chuck patty with smoked turkey bacon, aged cheddar, rocket, tomato jam and the secret Amara sauce in a charcoal brioche bun. Served with truffle parmesan fries.',
    ingredients: ['Prime beef', 'Charcoal brioche', 'Aged cheddar', 'Turkey bacon', 'Tomato jam', 'Truffle fries'],
    allergens: ['Gluten', 'Dairy', 'Eggs', 'Mustard'],
    dietary: ['Non-Vegetarian'],
    image: img('1568901346375-23c9450c58cd'),
    available: true, popular: true,
  },
  {
    id: 'd8', name: 'Halloumi & Avocado Toastie', category: 'Burgers & Sandwiches', price: 56,
    description: 'Grilled halloumi, smashed avocado, sun-dried tomato pesto on sourdough.',
    longDescription: 'Sourdough grilled to golden perfection, layered with smashed avocado, seared halloumi, sun-dried tomato pesto and rocket. A vegetarian favourite that never disappoints.',
    ingredients: ['Sourdough', 'Halloumi', 'Avocado', 'Sun-dried tomato pesto', 'Rocket'],
    allergens: ['Gluten', 'Dairy'],
    dietary: [],
    image: img('1528735602780-2552fd46c7af'),
    available: true, popular: true,
  },
  {
    id: 'd9', name: 'Margherita Royale', category: 'Pizza', price: 78,
    description: 'San Marzano tomato, fior di latte, basil, cold-pressed olive oil, 48h dough.',
    longDescription: 'Our dough ferments for 48 hours before being stretched by hand, topped with San Marzano DOP tomatoes, creamy fior di latte, torn basil and a drizzle of cold-pressed olive oil, then fired at 450°C.',
    ingredients: ['48h dough', 'San Marzano tomato', 'Fior di latte', 'Basil', 'Olive oil'],
    allergens: ['Gluten', 'Dairy'],
    dietary: [],
    image: img('1513104890138-7c749659a591'),
    available: true, popular: true,
  },
  {
    id: 'd10', name: 'Truffle Funghi Pizza', category: 'Pizza', price: 98,
    description: 'Porcini cream, mozzarella, mixed wild mushrooms, truffle honey, rocket.',
    longDescription: 'A love letter to fungi. Porcini cream base, fior di latte, a forest of roasted wild mushrooms, finished after the oven with truffle honey, fresh rocket and shaved parmesan.',
    ingredients: ['Porcini cream', 'Wild mushrooms', 'Mozzarella', 'Truffle honey', 'Parmesan', 'Rocket'],
    allergens: ['Gluten', 'Dairy'],
    dietary: [],
    image: img('1604382354936-07c5d99771a5'),
    available: true, popular: false,
  },
  {
    id: 'd11', name: 'Pistachio Mille-Feuille', category: 'Desserts', price: 48,
    description: 'Layers of caramelised puff pastry, Sicilian pistachio crème, white chocolate glaze.',
    longDescription: 'Our patisserie team laminates and caramelises puff pastry daily, layering it with Sicilian pistachio crème pâtissière and finishing with a white chocolate glaze and crushed pistachios.',
    ingredients: ['Puff pastry', 'Sicilian pistachio', 'Crème pâtissière', 'White chocolate'],
    allergens: ['Gluten', 'Dairy', 'Nuts', 'Eggs'],
    dietary: [],
    image: img('1624352525884-f7e400f87674'),
    available: true, popular: true,
  },
  {
    id: 'd12', name: 'Date & Toffee Cake', category: 'Desserts', price: 42,
    description: 'Emirati sticky toffee pudding with medjool dates, clotted cream, toffee sauce.',
    longDescription: 'A Dubai classic, perfected. Moist medjool date sponge drenched in warm toffee sauce, served with clotted cream ice cream and candied date garnish.',
    ingredients: ['Medjool dates', 'Toffee sauce', 'Clotted cream', 'Brown sugar', 'Sponge'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    dietary: [],
    image: img('1587668178277-295251f900ce'),
    available: true, popular: false,
  },
  {
    id: 'd13', name: 'Signature Flat White', category: 'Coffee & Beverages', price: 26,
    description: 'Double ristretto of our Amara blend with velvet micro-foam.',
    longDescription: 'Our house blend — single-origin Colombian and Ethiopian beans roasted in Dubai — pulled as a double ristretto and finished with silky micro-foam. Rich, chocolatey, with notes of dried fruit.',
    ingredients: ['Amara house blend', 'Whole milk', 'Filtered water'],
    allergens: ['Dairy'],
    dietary: ['Gluten-Free'],
    image: img('1509042239860-f550ce710b93'),
    available: true, popular: true,
  },
  {
    id: 'd14', name: 'Rose & Pistachio Latte', category: 'Coffee & Beverages', price: 32,
    description: 'Espresso, steamed milk, rose syrup, crushed pistachio, dried rose petals.',
    longDescription: 'A signature Middle Eastern twist on the latte — double espresso, steamed milk, house-made rose syrup, crowned with crushed pistachio and dried rose petals.',
    ingredients: ['Espresso', 'Milk', 'Rose syrup', 'Pistachio', 'Rose petals'],
    allergens: ['Dairy', 'Nuts'],
    dietary: ['Gluten-Free'],
    image: img('1553787499-6f9133860d8d'),
    available: true, popular: true,
  },
  {
    id: 'd15', name: 'Iced Spanish Latte', category: 'Coffee & Beverages', price: 28,
    description: 'Espresso over ice with condensed milk and a float of cream.',
    longDescription: 'Bold double espresso poured over cold milk with a ribbon of condensed milk, finished with a slow float of cream. Sweet, strong, irresistible.',
    ingredients: ['Espresso', 'Condensed milk', 'Cream', 'Ice'],
    allergens: ['Dairy'],
    dietary: ['Gluten-Free'],
    image: img('1461023058943-07fcbe16d735'),
    available: true, popular: false,
  },
]

export const seedGallery = [
  { id: 'g1', title: 'Signature Flat White', category: 'Coffee', image: img('1509042239860-f550ce710b93', 900, 900) },
  { id: 'g2', title: 'Main Dining Hall', category: 'Interior', image: img('1517248135467-4c7ec60071fd', 900, 900) },
  { id: 'g3', title: 'The Amara Burger', category: 'Food', image: img('1568901346375-23c9450c58cd', 900, 900) },
  { id: 'g4', title: 'Pistachio Mille-Feuille', category: 'Desserts', image: img('1624352525884-f7e400f87674', 900, 900) },
  { id: 'g5', title: 'Latte Art Moments', category: 'Coffee', image: img('1461023058943-07fcbe16d735', 900, 900) },
  { id: 'g6', title: 'Terrace Evening', category: 'Interior', image: img('1554118811-1e0d58224f24', 900, 900) },
  { id: 'g7', title: 'Chef at Work', category: 'Moments', image: img('1556910103-1c02745aae4d', 900, 900) },
  { id: 'g8', title: 'Truffle Funghi Pizza', category: 'Food', image: img('1604382354936-07c5d99771a5', 900, 900) },
  { id: 'g9', title: 'Anniversary Dinner', category: 'Moments', image: img('1414235077428-338989a2e8c0', 900, 900) },
]

export const seedReviews = [
  { id: 'r1', name: 'Layla H.', rating: 5, text: 'The most beautiful café in Dubai, honestly. The truffle shakshuka is out of this world and the staff treat you like family.' },
  { id: 'r2', name: 'James W.', rating: 5, text: 'Perfect for business breakfasts or a slow weekend brunch. The flat white is the best I have had in the UAE.' },
  { id: 'r3', name: 'Sara M.', rating: 5, text: 'We booked for my mother\'s birthday — the team went above and beyond. Elegant, warm, and the mille-feuille was divine.' },
]

export const defaultSettings = {
  cafeName: 'Café Amara',
  logoText: 'CA',
  address: 'Unit 12, Boulevard Plaza, Downtown Dubai, UAE',
  phone: '+971 4 555 0123',
  email: 'hello@cafeamara.ae',
  whatsapp: '+971 50 555 0123',
  hours: [
    { days: 'Monday – Thursday', time: '8:00 AM – 11:00 PM' },
    { days: 'Friday – Saturday', time: '8:00 AM – 1:00 AM' },
    { days: 'Sunday', time: '9:00 AM – 11:00 PM' },
  ],
  instagram: 'https://instagram.com/cafeamara',
  whatsappLink: 'https://wa.me/971505550123',
}

export const HERO_IMAGE = img('1495474472287-4d71bcdd2085', 1920, 1080)
export const INTERIOR_IMAGE = img('1554118811-1e0d58224f24', 1200, 800)
export const EXPERIENCE_IMAGES = [
  img('1447933601403-0c6688de566e', 800, 600),
  img('1517248135467-4c7ec60071fd', 800, 600),
  img('1556910103-1c02745aae4d', 800, 600),
]
export const ABOUT_IMAGES = [
  img('1554118811-1e0d58224f24', 1000, 700),
  img('1517248135467-4c7ec60071fd', 700, 900),
]
