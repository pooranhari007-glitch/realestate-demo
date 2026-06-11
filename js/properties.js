const PROPERTIES = [
  {
    id: 1,
    title: 'Skyline Penthouse',
    type: 'Apartment',
    price: '$1,250,000',
    priceNum: 1250000,
    beds: 3,
    baths: 2,
    sqft: 2100,
    location: 'Downtown, New York',
    status: 'For Sale',
    featured: true,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80'
    ],
    description: 'Stunning penthouse with floor-to-ceiling windows and panoramic city views. Open-plan living, premium finishes, and private terrace.',
    features: ['City Views', 'Private Terrace', 'Smart Home', 'Gym Access', 'Concierge', 'Parking']
  },
  {
    id: 2,
    title: 'Oakwood Family Home',
    type: 'House',
    price: '$875,000',
    priceNum: 875000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: 'Westchester, NY',
    status: 'For Sale',
    featured: true,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80'
    ],
    description: 'Spacious family home on a quiet tree-lined street. Large backyard, updated kitchen, and finished basement ideal for entertaining.',
    features: ['Large Garden', 'Updated Kitchen', 'Finished Basement', 'Garage', 'Fireplace', 'Near Schools']
  },
  {
    id: 3,
    title: 'Harbor View Apartment',
    type: 'Apartment',
    price: '$620,000',
    priceNum: 620000,
    beds: 2,
    baths: 2,
    sqft: 1450,
    location: 'Brooklyn, NY',
    status: 'For Sale',
    featured: true,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80'
    ],
    description: 'Bright waterfront apartment with harbor views. Modern building with rooftop lounge and 24/7 security.',
    features: ['Water Views', 'Rooftop Lounge', '24/7 Security', 'In-unit Laundry', 'Balcony']
  },
  {
    id: 4,
    title: 'Modern Townhouse',
    type: 'House',
    price: '$945,000',
    priceNum: 945000,
    beds: 3,
    baths: 2.5,
    sqft: 2200,
    location: 'Jersey City, NJ',
    status: 'For Sale',
    featured: false,
    image: 'https://images.unsplash.com/photo-1605276374101-dee2a0ed3cd6?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1605276374101-dee2a0ed3cd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80'
    ],
    description: 'Contemporary townhouse with sleek design, private rooftop deck, and open-concept main floor.',
    features: ['Rooftop Deck', 'Open Concept', 'Designer Finishes', 'Private Entry', 'Storage']
  },
  {
    id: 5,
    title: 'Garden Lane Villa',
    type: 'House',
    price: '$1,580,000',
    priceNum: 1580000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    location: 'Greenwich, CT',
    status: 'For Sale',
    featured: false,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80'
    ],
    description: 'Elegant villa set on landscaped grounds. Pool, home office, and chef\'s kitchen in a prestigious neighborhood.',
    features: ['Swimming Pool', 'Home Office', 'Chef Kitchen', 'Landscaped Garden', 'Wine Cellar']
  },
  {
    id: 6,
    title: 'Metro Studio Loft',
    type: 'Apartment',
    price: '$425,000',
    priceNum: 425000,
    beds: 1,
    baths: 1,
    sqft: 850,
    location: 'Manhattan, NY',
    status: 'For Sale',
    featured: false,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      'https://images.unsplash.com/photo-1536376072261-37c9d8d0a9f0?w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80'
    ],
    description: 'Stylish loft apartment perfect for urban professionals. High ceilings, exposed brick, steps from transit.',
    features: ['High Ceilings', 'Exposed Brick', 'Transit Access', 'Doorman Building']
  }
];
