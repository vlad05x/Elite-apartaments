import type { Property } from '@/types/property';

export const properties: Property[] = [
  {
    id: 'marina-penthouse-01',
    title: 'Marina Sky Penthouse',
    description: 'Breathtaking penthouse with panoramic Dubai Marina views, double-height living and premium finishes.',
    type: 'sale',
    price: 8400000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqm: 420,
    location: 'Dubai Marina',
    latitude: 25.0800,
    longitude: 55.1400,
    images: [
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Amir Hassan',
      phone: '+971501234567',
      whatsappUrl: 'https://wa.me/971501234567',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'downtown-2br-02',
    title: 'Downtown Boulevard 2BR',
    description: 'Stylish 2-bedroom with Burj Khalifa views and direct boulevard access.',
    type: 'rent',
    price: 260000,
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 120,
    location: 'Downtown',
    latitude: 25.1972,
    longitude: 55.2744,
    images: [
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Sara Ali',
      phone: '+971555444333',
      whatsappUrl: 'https://wa.me/971555444333',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'palm-villa-03',
    title: 'Palm Jumeirah Beachfront Villa',
    description: 'Ultimate beachfront living with private pool and direct sand access.',
    type: 'sale',
    price: 19500000,
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 780,
    location: 'Palm Jumeirah',
    latitude: 25.1121,
    longitude: 55.1396,
    images: [
      'https://images.unsplash.com/photo-1490197415175-074fd86b1fcc?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Omar Farouk',
      phone: '+971507777888',
      whatsappUrl: 'https://wa.me/971507777888',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'business-bay-loft-04',
    title: 'Business Bay Designer Loft',
    description: 'Contemporary loft with canal views and artistic interior.',
    type: 'rent',
    price: 180000,
    bedrooms: 1,
    bathrooms: 2,
    areaSqm: 95,
    location: 'Business Bay',
    latitude: 25.1856,
    longitude: 55.2630,
    images: [
      'https://images.unsplash.com/photo-1502003148287-a82ef80a6abc?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500937386664-56f3aa1c0f83?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Lina Noor',
      phone: '+971509998877',
      whatsappUrl: 'https://wa.me/971509998877',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'jbr-sea-05',
    title: 'JBR Sea View Residence',
    description: 'Bright and airy apartment with full sea view and large balcony.',
    type: 'rent',
    price: 220000,
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 130,
    location: 'JBR',
    latitude: 25.0750,
    longitude: 55.1372,
    images: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1461409971633-aa0e46732112?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Yousef Karim',
      phone: '+971522223344',
      whatsappUrl: 'https://wa.me/971522223344',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'jlt-park-06',
    title: 'JLT Parkside 3BR',
    description: 'Family-friendly residence overlooking the park, close to metro.',
    type: 'sale',
    price: 3200000,
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 165,
    location: 'JLT',
    latitude: 25.0756,
    longitude: 55.1459,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1484100356142-db6ab6244067?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Nadia Rahman',
      phone: '+971566661111',
      whatsappUrl: 'https://wa.me/971566661111',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'jvc-cozy-07',
    title: 'JVC Cozy 1BR',
    description: 'Efficient one-bedroom with modern finishes and community amenities.',
    type: 'rent',
    price: 90000,
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 65,
    location: 'JVC',
    latitude: 25.0497,
    longitude: 55.2117,
    images: [
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512914882980-8fdd4d746b2e?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Karim Suleiman',
      phone: '+971544445555',
      whatsappUrl: 'https://wa.me/971544445555',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
  {
    id: 'downtown-loft-08',
    title: 'Downtown High-Rise Loft',
    description: 'Loft living in the heart of Downtown with skyline vistas.',
    type: 'sale',
    price: 4700000,
    bedrooms: 2,
    bathrooms: 3,
    areaSqm: 150,
    location: 'Downtown',
    latitude: 25.1950,
    longitude: 55.2750,
    images: [
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464316325666-63beaf639dbb?q=80&w=1600&auto=format&fit=crop'
    ],
    agent: {
      name: 'Layla Mansour',
      phone: '+971588880000',
      whatsappUrl: 'https://wa.me/971588880000',
      telegramUrl: 'https://t.me/your_agent',
    },
  },
];

export const districts = Array.from(new Set(properties.map(p => p.location))).sort();
