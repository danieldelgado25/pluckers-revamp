import type { MenuItem, Sauce } from '@/lib/types'

// ─── Sauces ───────────────────────────────────────────────────────────────────
// Heat level: 1 (mild) → 5 (extreme)

export const SAUCES: Sauce[] = [
  {
    id: 'classic-buffalo',
    name: 'Classic Buffalo',
    description: 'The original — tangy, buttery, perfectly balanced heat.',
    heatLevel: 2,
    flavor: ['tangy', 'buttery'],
    tags: ['classic', 'tangy', 'medium-heat', 'crowd-pleaser'],
  },
  {
    id: 'lemon-pepper',
    name: 'Lemon Pepper',
    description: 'Bright citrus with a cracked pepper punch. A Pluckers staple.',
    heatLevel: 1,
    flavor: ['citrus', 'savory'],
    tags: ['no-heat', 'citrus', 'dry-rub', 'crowd-pleaser'],
    isNew: false,
  },
  {
    id: 'honey-sriracha',
    name: 'Honey Sriracha',
    description: 'Sweet heat with a slow burn. Sticky and addictive.',
    heatLevel: 3,
    flavor: ['sweet', 'tangy'],
    tags: ['sweet', 'medium-heat', 'sticky', 'crowd-pleaser'],
  },
  {
    id: 'garlic-parmesan',
    name: 'Garlic Parmesan',
    description: 'Rich, garlicky, and loaded with parmesan. Zero heat, all flavor.',
    heatLevel: 1,
    flavor: ['savory', 'buttery', 'garlicky'],
    tags: ['no-heat', 'savory', 'cheesy', 'crowd-pleaser'],
  },
  {
    id: 'plucker-sauce',
    name: 'Plucker Sauce',
    description: "The house special. What's in it? You'll have to try it.",
    heatLevel: 2,
    flavor: ['tangy', 'smoky'],
    tags: ['house-special', 'mystery', 'medium-heat'],
    isNew: false,
  },
  {
    id: 'death',
    name: 'Death',
    description: 'Extremely hot. Not for the faint of heart. You have been warned.',
    heatLevel: 5,
    flavor: ['savory'],
    tags: ['extreme-heat', 'challenge', 'heat-seekers'],
  },
  {
    id: 'korean-bbq',
    name: 'Korean BBQ',
    description: 'Sweet, savory, and slightly smoky with classic Korean flavors.',
    heatLevel: 2,
    flavor: ['sweet', 'savory', 'smoky'],
    tags: ['sweet', 'medium-heat', 'smoky', 'crowd-pleaser'],
    isNew: true,
  },
]

// ─── Menu Items (sample — full dataset to be populated) ──────────────────────

export const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  {
    id: 'fried-pickles',
    name: 'Fried Pickles',
    description: 'Crispy battered dill pickles with ranch dipping sauce.',
    price: 9.99,
    category: 'appetizers',
    allergens: ['gluten', 'dairy', 'eggs'],
    popular: true,
  },
  {
    id: 'queso',
    name: 'Queso',
    description: 'House-made queso with jalapeños. Served with tortilla chips.',
    price: 8.99,
    category: 'appetizers',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'loaded-tots',
    name: 'Loaded Tots',
    description: 'Crispy tater tots loaded with queso, jalapeños, and sour cream.',
    price: 10.99,
    category: 'appetizers',
    allergens: ['dairy', 'gluten'],
    popular: true,
  },

  // Entrées — Wings
  {
    id: 'traditional-wings-6',
    name: 'Traditional Wings (6)',
    description: 'Six bone-in wings tossed in your choice of sauce.',
    price: 13.99,
    category: 'entrees',
    filter: 'wings',
    allergens: [],
    popular: true,
  },
  {
    id: 'traditional-wings-12',
    name: 'Traditional Wings (12)',
    description: 'Twelve bone-in wings tossed in your choice of sauce.',
    price: 24.99,
    category: 'entrees',
    filter: 'wings',
    allergens: [],
    popular: true,
  },

  // Entrées — Boneless
  {
    id: 'boneless-wings-6',
    name: 'Boneless Wings (6)',
    description: 'Six crispy boneless wings tossed in your choice of sauce.',
    price: 11.99,
    category: 'entrees',
    filter: 'boneless',
    allergens: ['gluten'],
  },

  // Entrées — Sandwiches
  {
    id: 'buffalo-chicken-sandwich',
    name: 'Buffalo Chicken Sandwich',
    description: 'Crispy chicken breast tossed in buffalo, topped with pickles and ranch on a brioche bun.',
    price: 13.99,
    category: 'entrees',
    filter: 'sandwiches',
    allergens: ['gluten', 'dairy', 'eggs'],
  },

  // Entrées — Burgers
  {
    id: 'plucker-burger',
    name: 'Plucker Burger',
    description: 'Half-pound smash burger with Plucker Sauce, cheddar, lettuce, tomato, onion.',
    price: 14.99,
    category: 'entrees',
    filter: 'burgers',
    allergens: ['gluten', 'dairy', 'eggs'],
    popular: true,
  },

  // Entrées — Salads
  {
    id: 'classic-caesar',
    name: 'Classic Caesar',
    description: 'Romaine, shaved parmesan, house croutons, Caesar dressing.',
    price: 11.99,
    category: 'entrees',
    filter: 'salads',
    allergens: ['gluten', 'dairy', 'eggs', 'fish'],
  },

  // Sides
  {
    id: 'fries',
    name: 'Seasoned Fries',
    description: 'Crispy seasoned fries.',
    price: 3.99,
    category: 'sides',
    allergens: ['gluten'],
  },
  {
    id: 'side-caesar',
    name: 'Side Caesar',
    description: 'Side portion of our classic Caesar salad.',
    price: 4.99,
    category: 'sides',
    allergens: ['gluten', 'dairy', 'eggs', 'fish'],
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    description: 'House-made creamy coleslaw.',
    price: 2.99,
    category: 'sides',
    allergens: ['eggs', 'dairy'],
  },

  // Desserts
  {
    id: 'chocolate-cake',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center. Served with vanilla ice cream.',
    price: 7.99,
    category: 'desserts',
    allergens: ['gluten', 'dairy', 'eggs'],
  },
]

// Helper: get items by category
export const getByCategory = (category: MenuItem['category']) =>
  MENU_ITEMS.filter((item) => item.category === category)

// Helper: get entrees by filter
export const getEntreesByFilter = (filter: MenuItem['filter']) =>
  filter === 'all' || !filter
    ? MENU_ITEMS.filter((i) => i.category === 'entrees')
    : MENU_ITEMS.filter((i) => i.category === 'entrees' && i.filter === filter)
