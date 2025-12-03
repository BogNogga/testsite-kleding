import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Merino Wool Structured Coat',
    price: 245.00,
    description: 'A timeless silhouette crafted from 100% premium Merino wool. Features a tailored fit, notch lapels, and a sustainable viscose lining. Perfect for transitional weather and layering over both casual and formal attire.',
    // Updated to a specific high-quality coat image
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000&auto=format&fit=crop',
    colors: [
      { name: 'Charcoal', hex: '#374151', class: 'bg-gray-700' },
      { name: 'Camel', hex: '#D4A373', class: 'bg-[#D4A373]' },
      { name: 'Midnight', hex: '#1e3a8a', class: 'bg-blue-900' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'p2',
    name: 'Japanese Denim Overshirt',
    price: 128.50,
    description: 'Expertly woven Japanese selvedge denim in a relaxed overshirt fit. Stone-washed for immediate softness with durable double-stitched seams. Versatile enough to be worn as a light jacket or a heavy shirt.',
    // Updated to a specific high-quality denim image
    image: 'https://images.unsplash.com/photo-1604176354204-9268737828fa?q=80&w=1000&auto=format&fit=crop',
    colors: [
      { name: 'Indigo Wash', hex: '#312e81', class: 'bg-indigo-900' },
      { name: 'Black Rinse', hex: '#171717', class: 'bg-neutral-900' },
      { name: 'Light Blue', hex: '#93c5fd', class: 'bg-blue-300' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  }
];