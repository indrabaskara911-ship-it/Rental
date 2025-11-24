import { Equipment, Customer, Review } from './types';

export const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: '1',
    name: 'Tenda Dome 4 Person',
    category: 'Tenda',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800',
    available: true,
    description: 'Tenda double layer tahan air, cocok untuk keluarga.'
  },
  {
    id: '2',
    name: 'Carrier 60L',
    category: 'Tas',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1553969420-fb915228af51?auto=format&fit=crop&q=80&w=800',
    available: true,
    description: 'Tas gunung ergonomis dengan backsystem nyaman.'
  },
  {
    id: '3',
    name: 'Kompor Portable Windproof',
    category: 'Masak',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1595786653229-87364d998188?auto=format&fit=crop&q=80&w=800',
    available: false,
    description: 'Kompor lapangan anti angin, efisien gas.'
  },
  {
    id: '4',
    name: 'Sleeping Bag Polar',
    category: 'Aksesoris',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1623912630794-6d933393240e?auto=format&fit=crop&q=80&w=800',
    available: true,
    description: 'Menjaga suhu tubuh tetap hangat di malam dingin.'
  },
  {
    id: '5',
    name: 'Flysheet 3x4',
    category: 'Tenda',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=800',
    available: true,
    description: 'Pelindung tambahan untuk tenda atau area masak.'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    name: 'Budi Santoso',
    phone: '08123456789',
    email: 'budi@example.com',
    joinDate: '2023-01-15',
    activeRentals: 1
  },
  {
    id: 'c2',
    name: 'Siti Aminah',
    phone: '08987654321',
    email: 'siti@example.com',
    joinDate: '2023-03-20',
    activeRentals: 0
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    customerId: 'c1',
    rating: 5,
    comment: 'Pelayanan sangat ramah, alat bersih dan terawat.',
    date: '2023-10-01'
  },
  {
    id: 'r2',
    customerId: 'c2',
    rating: 4,
    comment: 'Harga terjangkau, tapi stok tenda sering habis.',
    date: '2023-10-05'
  },
  {
    id: 'r3',
    customerId: 'c1',
    rating: 5,
    comment: 'Sleeping bag wangi, mantap!',
    date: '2023-10-10'
  }
];