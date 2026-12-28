/**
 * Centralized editable business configuration for Brew & Bloom.
 * NOTE: Demonstration details are used below until verified client information is provided.
 * Replace contact details, map URL, social links, and Formspree endpoints before live launch.
 */

export const FORMSPREE_CONFIG = {
  reservationEndpoint:
    import.meta.env.VITE_FORMSPREE_RESERVATION_ENDPOINT || '',
  contactEndpoint: import.meta.env.VITE_FORMSPREE_CONTACT_ENDPOINT || '',
};

export const BUSINESS_INFO = {
  name: 'Brew & Bloom',
  tagline: 'Artisan Café & Bakery',
  heroHeadline: 'Good Coffee. Great Moments.',
  heroDescription:
    'Small-batch specialty coffee, slow-fermented sourdough, and warm hospitality crafted to slow down your day.',
  heroImage:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=85',
  aboutImage:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
  aboutDetailImage:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85',
  // Editable demonstration contact details
  isDemoData: true,
  address: '42 Race Course Road, Coimbatore, Tamil Nadu 641018 (Demo Address)',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  whatsappPrefill:
    'Hello Brew & Bloom, I would like to enquire about your menu or a table reservation.',
  email: 'hello@brewandbloom.example',
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 9:30 PM' },
    { day: 'Saturday – Sunday', time: '8:30 AM – 10:30 PM' },
  ],
  // Update with a verified Google Maps embed URL for the real client location
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=76.9600%2C10.9960%2C76.9880%2C11.0140&layer=mapnik',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Race+Course+Road+Coimbatore',
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  developerCredit: 'Designed & Developed by Navaneeth P | ApnoAI Web Development Intern',
};

export const MENU_CATEGORIES = [
  'All',
  'Coffee',
  'Tea & Beverages',
  'Breakfast',
  'Bakery',
  'Desserts',
  'Signature Dishes',
];

export const MENU_ITEMS = [
  {
    id: 'espresso-tonic',
    name: 'Signature Espresso Tonic',
    category: 'Coffee',
    price: 220,
    dietary: ['Vegan', 'Dairy-Free'],
    description:
      'Double shot of single-origin espresso layered over chilled botanical tonic and a twist of orange peel.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'velvet-flat-white',
    name: 'Velvet Flat White',
    category: 'Coffee',
    price: 195,
    dietary: ['Vegetarian'],
    description:
      'Silky micro-foamed milk poured over a balanced double ristretto with notes of roasted hazelnut and cocoa.',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pour-over-v60',
    name: 'House Pour-Over (V60)',
    category: 'Coffee',
    price: 210,
    dietary: ['Vegan', 'Sugar-Free'],
    description:
      'Hand-poured Chikmagalur medium roast brewed to order for a clean, floral, bright finish.',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish Latte',
    category: 'Coffee',
    price: 235,
    dietary: ['Vegetarian'],
    description:
      'Chilled espresso blended with lightly sweetened condensed milk and velvety cold milk over ice.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'masala-chai-pot',
    name: 'Whole-Spice Masala Chai',
    category: 'Tea & Beverages',
    price: 160,
    dietary: ['Vegetarian'],
    description:
      'Assam loose-leaf tea simmered slowly with crushed green cardamom, ginger, clove, and cinnamon.',
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'matcha-oat-latte',
    name: 'Ceremonial Matcha Oat Latte',
    category: 'Tea & Beverages',
    price: 265,
    dietary: ['Vegan', 'Dairy-Free'],
    description:
      'Whisked Uji matcha served smooth with steamed oat milk and a subtle touch of jaggery syrup.',
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hibiscus-citrus-cooler',
    name: 'Hibiscus Citrus Cooler',
    category: 'Tea & Beverages',
    price: 185,
    dietary: ['Vegan', 'Caffeine-Free'],
    description:
      'Cold-steeped hibiscus petals bright with fresh lime juice, crushed mint, and sparkling water.',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'avocado-sourdough-tartine',
    name: 'Avocado Sourdough Tartine',
    category: 'Breakfast',
    price: 340,
    dietary: ['Vegan'],
    description:
      'Toasted country sourdough topped with smashed avocado, cherry tomatoes, dukkah, and microgreens.',
    image:
      'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'brioche-french-toast',
    name: 'Vanilla Brioche French Toast',
    category: 'Breakfast',
    price: 320,
    dietary: ['Vegetarian'],
    description:
      'Thick-cut house brioche dipped in vanilla bean custard, topped with seasonal berries and maple drizzle.',
    image:
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'berry-granola-bowl',
    name: 'Roasted Nut & Berry Granola Bowl',
    category: 'Breakfast',
    price: 290,
    dietary: ['Vegetarian', 'Gluten-Free'],
    description:
      'House-toasted oats, almonds, pumpkin seeds, thick Greek yoghurt, seasonal fruit, and wildflower honey.',
    image:
      'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'butter-croissant',
    name: 'Classic Butter Croissant',
    category: 'Bakery',
    price: 165,
    dietary: ['Vegetarian'],
    description:
      'Crisp, laminated French-style pastry baked fresh every morning with cultured butter.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cinnamon-cardamom-bun',
    name: 'Cinnamon & Cardamom Knot',
    category: 'Bakery',
    price: 180,
    dietary: ['Vegetarian'],
    description:
      'Soft braided dough swirled with brown butter, Ceylon cinnamon, freshly ground cardamom, and pearl sugar.',
    image:
      'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'country-sourdough-loaf',
    name: 'Country Sourdough Loaf',
    category: 'Bakery',
    price: 280,
    dietary: ['Vegan'],
    description:
      'Naturally leavened 24-hour fermented boule with a caramelized crust and tender open crumb.',
    image:
      'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'burnt-basque-cheesecake',
    name: 'Burnt Basque Cheesecake',
    category: 'Desserts',
    price: 295,
    dietary: ['Vegetarian', 'Gluten-Free'],
    description:
      'Caramelized top with a silky, lightly sweet custard center served at room temperature.',
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'espresso-tiramisu',
    name: 'Classic Espresso Tiramisu',
    category: 'Desserts',
    price: 310,
    dietary: ['Vegetarian'],
    description:
      'Ladyfingers soaked in freshly pulled house espresso, layered with whipped mascarpone and dark cocoa.',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'truffle-mushroom-melt',
    name: 'Wild Mushroom Sourdough Melt',
    category: 'Signature Dishes',
    price: 380,
    dietary: ['Vegetarian'],
    description:
      'Thyme-sautéed cremini mushrooms, caramelized onions, and aged cheddar pressed crisp on house sourdough.',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pesto-burrata-flatbread',
    name: 'Roasted Tomato & Pesto Flatbread',
    category: 'Signature Dishes',
    price: 410,
    dietary: ['Vegetarian'],
    description:
      'Crisp stone-baked flatbread layered with basil walnut pesto, blistered tomatoes, mozzarella, and rocket.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  },
];

export const SIGNATURE_PRODUCTS = [
  {
    id: 'sig-croissant',
    label: 'Morning Bake',
    title: 'Laminated Butter Croissant',
    price: '₹165',
    description:
      'Folded in small batches over two days with cultured butter and baked until deep amber and shattering crisp.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'sig-latte',
    label: 'House Pour',
    title: 'Single-Origin Flat White',
    price: '₹195',
    description:
      'Pulled from freshly roasted Chikmagalur beans with velvety steamed milk — balanced, nutty, and comforting.',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'sig-cheesecake',
    label: 'Pastry Table',
    title: 'Burnt Basque Cheesecake',
    price: '₹295',
    description:
      'Baked hot for a toasted caramel crust that gives way to a remarkably light, creamy vanilla bean center.',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85',
  },
];

export const GALLERY_IMAGES = [
  {
    id: 'g1',
    title: 'Morning Pour-Over Ritual',
    category: 'Coffee',
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80',
    alt: 'Barista preparing coffee in a warmly lit artisan café',
  },
  {
    id: 'g2',
    title: 'Freshly Baked Morning Pastries',
    category: 'Bakery',
    src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Golden croissants and artisan breads arranged on a bakery counter',
  },
  {
    id: 'g3',
    title: 'Warm Timber Seating Area',
    category: 'Ambience',
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    alt: 'Inviting café interior with warm lighting and wooden tables',
  },
  {
    id: 'g4',
    title: 'Latte Art Craftsmanship',
    category: 'Coffee',
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ceramic cup of freshly poured latte art on a café table',
  },
  {
    id: 'g5',
    title: 'Weekend Brunch Spread',
    category: 'Food',
    src: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?auto=format&fit=crop&w=1200&q=80',
    alt: 'Artisan desserts and pastries laid out on a table',
  },
  {
    id: 'g6',
    title: 'Evening Espresso Counter',
    category: 'Ambience',
    src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cozy café seating beside sunlit windows and greenery',
  },
];

// Clearly marked demonstration reviews until verified customer testimonials are provided
export const DEMO_REVIEWS = [
  {
    id: 'r1',
    name: 'Ananya R.',
    label: 'Demo Review',
    rating: 5,
    quote:
      'The calm atmosphere and freshly poured flat white make this an effortless spot to slow down over a weekend morning.',
  },
  {
    id: 'r2',
    name: 'Karthik M.',
    label: 'Demo Review',
    rating: 5,
    quote:
      'Crisp butter croissants right out of the oven and a wild mushroom sourdough melt that feels genuinely made from scratch.',
  },
  {
    id: 'r3',
    name: 'Divya S.',
    label: 'Demo Review',
    rating: 5,
    quote:
      'Thoughtful lighting, warm seating, and friendly service. Easily the kind of neighborhood café you want to linger in.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'hours',
    question: 'What are your opening hours?',
    answer:
      'We are open Monday through Friday from 8:00 AM to 9:30 PM, and Saturday through Sunday from 8:30 AM to 10:30 PM. Holiday hours may vary.',
  },
  {
    id: 'reservations',
    question: 'How do table reservations work?',
    answer:
      'You can submit a reservation enquiry using our online form or reach out on WhatsApp. All bookings require confirmation from our café team based on seating availability.',
  },
  {
    id: 'takeaway',
    question: 'Do you offer takeaway and whole-loaf orders?',
    answer:
      'Yes, our entire beverage, bakery, and light-meal menu is available for takeaway. For whole sourdough loaves or larger pastry boxes, we recommend calling ahead.',
  },
  {
    id: 'payments',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept UPI (Google Pay, PhonePe, Paytm), major debit and credit cards, and cash at the counter.',
  },
  {
    id: 'parking',
    question: 'Is parking available near the café?',
    answer:
      'Limited street-side parking and two-wheeler bays are available right outside the café entrance. During peak weekend hours, nearby public parking is a short walk away.',
  },
];
