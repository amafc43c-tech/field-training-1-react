/**
 * Bundled fallback catalog.
 * It is used only when the live FakeStore API request fails (offline lab,
 * blocked network, API down) so the app keeps working instead of showing an
 * empty catalog. Shape matches the FakeStore API product object.
 */
export const sampleProducts = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    originalPrice: 129.95,
    category: "men's clothing",
    description: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve.',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg'
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirts',
    price: 22.3,
    originalPrice: 25.0,
    category: "men's clothing",
    description: 'Slim-fitting style with a contrast raglan long sleeve and a three-button henley placket.',
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879_.jpg'
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket',
    price: 55.99,
    originalPrice: 64.0,
    category: "men's clothing",
    description: 'Great outerwear jacket for spring, autumn and winter. A windbreaker with a casual fit.',
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg'
  },
  {
    id: 4,
    title: "Women's Solid Short Sleeve Boat Neck V",
    price: 12.99,
    originalPrice: 15.99,
    category: "women's clothing",
    description: 'Lightweight fabric with great stretch for all-day comfort.',
    image: 'https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg'
  },
  {
    id: 5,
    title: "Women's Snowboard Jacket Winter Coats",
    price: 56.99,
    originalPrice: 69.99,
    category: "women's clothing",
    description: 'Faux fur lining, waterproof and warm. Perfect for the slopes or a cold city walk.',
    image: 'https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg'
  },
  {
    id: 6,
    title: "John Hardy Women's Legends Naga Gold Bracelet",
    price: 695.0,
    originalPrice: 799.0,
    category: 'jewelery',
    description: 'From the Legends collection, inspired by the mythical water dragon that protects the ocean pearl.',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg'
  },
  {
    id: 7,
    title: 'WD 4TB Gaming Drive Works with Playstation 4',
    price: 114.0,
    originalPrice: 135.0,
    category: 'electronics',
    description: 'Expand your console storage and take your games anywhere.',
    image: 'https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg'
  },
  {
    id: 8,
    title: 'Acer SB220Q bi 21.5 inches Full HD Monitor',
    price: 599.0,
    originalPrice: 649.0,
    category: 'electronics',
    description: '21.5 inch Full HD widescreen IPS monitor with a 75Hz refresh rate and 4ms response time.',
    image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg'
  }
];

export default sampleProducts;
