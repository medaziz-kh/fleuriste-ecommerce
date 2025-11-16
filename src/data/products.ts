import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Bouquet Romantique',
    description: 'Un magnifique bouquet de roses rouges et blanches, parfait pour déclarer votre amour.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=800&fit=crop',
    category: 'Bouquets',
    inStock: true,
  },
  {
    id: '2',
    name: 'Arrangement Printanier',
    description: 'Un mélange coloré de tulipes, jonquilles et jacinthes pour célébrer le printemps.',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=800&fit=crop',
    category: 'Arrangements',
    inStock: true,
  },
  {
    id: '3',
    name: 'Roses Élégantes',
    description: 'Douze roses rouges premium dans un vase en verre élégant.',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&h=800&fit=crop',
    category: 'Bouquets',
    inStock: true,
  },
  {
    id: '4',
    name: 'Composition Champêtre',
    description: 'Un arrangement délicat de fleurs des champs dans un panier en osier.',
    price: 40.00,
    image: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=600&h=800&fit=crop',
    category: 'Arrangements',
    inStock: true,
  },
  {
    id: '5',
    name: 'Orchidées Exotiques',
    description: 'Des orchidées blanches raffinées dans un pot décoratif moderne.',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=800&fit=crop',
    category: 'Plantes',
    inStock: true,
  },
  {
    id: '6',
    name: 'Bouquet de Mariage',
    description: 'Un bouquet de mariée élégant avec roses blanches, eucalyptus et gypsophile.',
    price: 75.00,
    image: 'https://images.unsplash.com/photo-1594736797933-d0cbc0b0c0a0?w=600&h=800&fit=crop',
    category: 'Bouquets',
    inStock: true,
  },
  {
    id: '7',
    name: 'Lys et Roses',
    description: 'Un arrangement sophistiqué de lys blancs et roses roses.',
    price: 50.00,
    image: 'https://images.unsplash.com/photo-1606041011872-bb1c714b49d1?w=600&h=800&fit=crop',
    category: 'Arrangements',
    inStock: true,
  },
  {
    id: '8',
    name: 'Succulentes Décoratives',
    description: 'Un assortiment de succulentes dans des pots en céramique design.',
    price: 30.00,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=800&fit=crop',
    category: 'Plantes',
    inStock: true,
  },
];

export const categories = [
  { id: 'all', name: 'Tous', icon: '🌺' },
  { id: 'Bouquets', name: 'Bouquets', icon: '💐' },
  { id: 'Arrangements', name: 'Arrangements', icon: '🌸' },
  { id: 'Plantes', name: 'Plantes', icon: '🌿' },
];

