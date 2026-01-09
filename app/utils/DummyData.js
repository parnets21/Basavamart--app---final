export const PRODUCTS = [
  {
    id: '1',
    name: 'Tyco Pipes',
    price: 79.99,
    imageUrl: require('../assets/tyco1.jpg'),
    description: 'lorem ipsum',
  },
  {
    id: '2',
    name: 'Motors',
    price: 129.99,
    imageUrl: require('../assets/motor1.jpg'),
    description: 'random Description',
  },
  {
    id: '3',
    name: 'Fire Suppressor',
    price: 199.99,
    imageUrl: require('../assets/fire1.jpg'),
    description: 'High-quality Fire Suppressor',
  },
  {
    id: '4',
    name: 'Cupboard',
    price: 199.99,
    imageUrl: require('../assets/cupboard1.jpg'),
    description: 'High-quality Fire Suppressor',
  },
  {
    id: '5',
    name: 'Tool Sets',
    price: 199.99,
    imageUrl: require('../assets/toolsets.jpg'),
    description: 'High-quality Fire Suppressor',
  },
  {
    id: '6',
    name: 'Pumps',
    price: 199.99,
    imageUrl: require('../assets/pumps1.png'),
    description: 'High-quality Fire Suppressor',
  },
];

export const featuredProducts = [
  [
    {
      id: 1,
      name: 'Motor',
      price: '999',
      image: require('../assets/motor1.jpg'),
    },
    {
      id: 2,
      name: 'Pumps',
      price: '199',
      image: require('../assets/pumps1.png'),
    },
  ],
  [
    {
      id: 3,
      name: 'Fire Suppressor',
      price: '149',
      image: require('../assets/fire1.jpg'),
    },
    {
      id: 4,
      name: 'Toolsets',
      price: '79',
      image: require('../assets/toolsets.jpg'),
    },
  ],
  [
    {
      id: 1,
      name: 'Motor',
      price: '999',
      image: require('../assets/motor1.jpg'),
    },
    {
      id: 2,
      name: 'Pumps',
      price: '199',
      image: require('../assets/pumps1.png'),
    },
  ],
];

export const hotDeals = [
  {
    id: 1,
    name: 'Fire Suppressor',
    price: '599',
    image: require('../assets/fire1.jpg'),
  },
  {
    id: 2,
    name: 'Motor',
    price: '99',
    image: require('../assets/motor1.jpg'),
  },
  {
    id: 3,
    name: 'Toolsets',
    price: '249',
    image: require('../assets/toolsets.jpg'),
  },
  {
    id: 4,
    name: 'Fire Suppressor',
    price: '599',
    image: require('../assets/fire1.jpg'),
  },
  {
    id: 5,
    name: 'Toolsets',
    price: '249',
    image: require('../assets/toolsets.jpg'),
  },
  {
    id: 6,
    name: 'Motor',
    price: '99',
    image: require('../assets/motor1.jpg'),
  },
];

export const orders = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'pending',
    totalPrice: 299.99,
    totalItems: 3,
    items: [
      {name: 'Wireless Headphones', quantity: 2},
      {name: 'Phone Case', quantity: 1},
    ],
  },
  {
    id: 'ORD-2024-002',
    date: '2024-02-20',
    status: 'shipped',
    totalPrice: 159.5,
    totalItems: 2,
    items: [
      {name: 'Smart Watch', quantity: 1},
      {name: 'Charging Cable', quantity: 1},
    ],
  },
  {
    id: 'ORD-2024-003',
    date: '2024-03-10',
    status: 'delivered',
    totalPrice: 499.0,
    totalItems: 1,
    items: [{name: 'Laptop', quantity: 1}],
  },
];

export const orderData = {
  orderId: 'ORD-2024-001',
  orderDate: '2024-01-15',
  status: 'Shipped',
  price: 249.99,
  items: {
    productImg: require('../assets/motor1.jpg'),
    productName: 'Pipes',
    totalPrice: 2250,
    variant: {
      name: '30mm',
      qty: 9,
      price: 249.99,
    },
  },
  type: 'Cash',
  paymentTerm: '45 Days',
  address: {
    firstName: 'John',
    lastName: 'Doe',
    addressLine1: '123 Main Street',
    addressLine2: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    zipCode: '10001',
  },
};

export const dummyProducts = [
  {
    id: 1,
    name: 'Fire Suppressor',
    price: 599,
    image: require('../assets/fire1.jpg'),
    brand: 'Tyco',
    category: 'Pipes',
    subcategory: 'Pendent',
  },
  {
    id: 2,
    name: 'Motor1',
    price: 99,
    image: require('../assets/motor1.jpg'),
    brand: 'Tyco',
    category: 'Electrical',
    subcategory: 'Pendent68',
  },
  {
    id: 3,
    name: 'Toolsets',
    price: 249,
    image: require('../assets/toolsets.jpg'),
    brand: 'Zoloto',
    category: 'Electrical',
    subcategory: 'Pendent68',
  },
  {
    id: 4,
    name: 'Fire Suppressor2',
    price: 509,
    image: require('../assets/fire1.jpg'),
    brand: 'trinity',
    category: 'Nozzeles',
    subcategory: 'Upright68',
  },
  {
    id: 5,
    name: 'Toolsets2',
    price: 279,
    image: require('../assets/toolsets.jpg'),
    brand: 'Safex',
    category: 'Sprinklers',
    subcategory: 'Coverage',
  },
  {
    id: 6,
    name: 'Motor2',
    price: 399,
    image: require('../assets/motor1.jpg'),
    brand: 'trinity',
    category: 'Nozzeles',
    subcategory: 'Coverage',
  },
  {
    id: 7,
    name: 'Motor3',
    price: 699,
    image: require('../assets/motor1.jpg'),
    brand: 'trinity',
    category: 'Electrical',
    subcategory: 'Std Coverage',
  },
];

export const Brands = [
  {id: 1, name: 'Tyco'},
  {id: 2, name: 'Newage'},
  {id: 3, name: 'trinity'},
  {id: 4, name: 'Zoloto'},
  {id: 5, name: 'Safex'},
  {id: 6, name: 'NVR'},
  {id: 7, name: 'Jindal Star'},
];

export const categories = [
  {id: 1, name: 'Sprinklers'},
  {id: 2, name: 'Nozzeles'},
  {id: 3, name: 'Genearl Purpose'},
  {id: 4, name: 'ToolSets'},
  {id: 5, name: 'Pipes'},
  {id: 6, name: 'Electrical'},
];

export const subcategories = [
  {
    id: 1,
    category: 'Sprinklers',
    name: 'Pendent68',
  },
  {
    id: 2,
    category: 'Nozzeles',
    name: 'Upright68',
  },
  {
    id: 3,
    category: 'Genearl Purpose',
    name: 'Pendent',
  },
  {
    id: 4,
    category: 'ToolSets',
    name: 'Std Coverage',
  },
  {
    id: 5,
    category: 'ToolSets',
    name: 'Std Coverage1',
  },
  {
    id: 6,
    category: 'Pipes',
    name: 'Pendent',
  },
];

export const product = [
  {
    id: 1,
    productName: 'Motor3',
    access: 'User',
    images: [
      require('../assets/motor1.jpg'),
      require('../assets/pumps1.png'),
      require('../assets/toolsets.jpg'),
    ],
    price: 699,
    video: 'https://youtube.com',
    brand: 'trinity',
    category: 'Electrical',
    subcategory: 'Std Coverage',
    available: 'Yes',
    productDescription: 'lorem ipsum',
    variants: [
      {
        id: 1,
        name: 'Std Coverage',
        description: 'lorem ipsum',
        weight: 30,
        qty: 10,
        unit: 'nos',
        hsn: '123456',
        stock: 120,
        listPrice: 600,
        discount: 30,
        discountAmt: 120,
        afterdiscountPrice: 330,
        profit: 9,
        profitMargin: 120,
        landingPrice: 750,
        tax: 12,
        taxAmt: 60,
        finalPrice: 780,
      },
      {
        id: 2,
        name: 'Std Coverage1',
        description: 'lorem ipsum',
        weight: 30,
        qty: 10,
        unit: 'nos',
        hsn: '123457',
        stock: 120,
        listPrice: 600,
        discount: 30,
        discountAmt: 120,
        afterdiscountPrice: 330,
        profit: 9,
        profitMargin: 120,
        landingPrice: 750,
        tax: 12,
        taxAmt: 60,
        finalPrice: 780,
      },
    ],
  },
];

export const bannerData = [
  {id: 1, image: require('../assets/banner1.jpg')},
  {id: 2, image: require('../assets/banner5.jpg')},
  {id: 3, image: require('../assets/banner6.jpg')},
];

export const brandsData = [
  {id: 1, name: 'Tyco', image: require('../assets/tyco1.jpg')},
  {id: 2, name: 'trinity', image: require('../assets/trinity.jpg')},
  {id: 3, name: 'Newage', image: require('../assets/fire1.jpg')},
  {id: 4, name: 'Tyco2', image: require('../assets/tyco1.jpg')},
  {id: 5, name: 'Newage', image: require('../assets/trinity.jpg')},
  {
    id: 6,
    name: 'Jindal',
    image: require('../assets/pumps1.png'),
  },
  {id: 7, name: 'Safex', image: require('../assets/trinity.jpg')},
  {
    id: 8,
    name: 'Trinity',
    image: require('../assets/tyco1.jpg'),
  },
  {id: 9, name: 'Jindal Star', image: require('../assets/fire1.jpg')},
  {id: 10, name: 'Tyco', image: require('../assets/tyco1.jpg')},
];

export const hotDealsData = [
  {
    id: 1,
    name: 'Pipes',
    image: require('../assets/pumps1.png'),
    price: 129.99,
    discount: 20,
  },
  {
    id: 2,
    name: 'Fire Suppressor',
    image: require('../assets/fire1.jpg'),
    price: 89.99,
    discount: 15,
  },
  {
    id: 3,
    name: 'Motor',
    image: require('../assets/motor1.jpg'),
    price: 49.99,
    discount: 25,
  },
];

export const bestSellerData = [
  {
    id: 1,
    name: 'Fire Suppressor',
    image: require('../assets/fire1.jpg'),
    price: 79.99,
  },
  {
    id: 2,
    name: 'Motor',
    image: require('../assets/motor1.jpg'),
    price: 39.99,
  },
  {
    id: 3,
    name: 'Pipes',
    image: require('../assets/pumps1.png'),
    price: 59.99,
  },
  {
    id: 4,
    name: 'tyco',
    image: require('../assets/tyco1.jpg'),
    price: 79.99,
  },
  {
    id: 5,
    name: 'Toolsets',
    image: require('../assets/toolsets.jpg'),
    price: 39.99,
  },
  {
    id: 6,
    name: 'Trinity',
    image: require('../assets/trinity.jpg'),
    price: 59.99,
  },
];

export const recentlyAddedData = [
  {
    id: 1,
    name: 'Motor1',
    image: require('../assets/motor1.jpg'),
    price: 149.99,
  },
  {
    id: 2,
    name: 'CupBoard',
    image: require('../assets/cupboard1.jpg'),
    price: 99.99,
  },
  {
    id: 3,
    name: 'toolsets',
    image: require('../assets/toolsets.jpg'),
    price: 19.99,
  },
  {
    id: 4,
    name: 'Fire Suppressor2',
    image: require('../assets/fire1.jpg'),
    price: 19.99,
  },
  {
    id: 5,
    name: 'toolsets',
    image: require('../assets/toolsets.jpg'),
    price: 19.99,
  },
  {
    id: 6,
    name: 'Fire Suppressor2',
    image: require('../assets/fire1.jpg'),
    price: 19.99,
  },
];
