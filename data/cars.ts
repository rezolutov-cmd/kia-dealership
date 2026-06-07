export interface Car {
  id: string;
  name: string;
  category: 'crossover' | 'sedan' | 'minivan' | 'hatchback';
  price: number;
  image: string;
  fuelConsumption: number; // L/100km
  engine: string;
  power: number; // hp
  torque: number; // Nm
  transmission: string;
  drive: string;
  seats: number;
  trunk: number; // liters
  trims: {
    name: string;
    price: number;
    features: string[];
  }[];
}

export const cars: Car[] = [
  {
    id: 'sportage',
    name: 'Kia Sportage',
    category: 'crossover',
    price: 3500000,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    fuelConsumption: 7.5,
    engine: '2.0 Gasoline',
    power: 150,
    torque: 195,
    transmission: 'Automatic 6-speed',
    drive: 'AWD/FWD',
    seats: 5,
    trunk: 540,
    trims: [
      {
        name: 'Smart',
        price: 3500000,
        features: ['Power steering', 'Air conditioning', 'Electric windows']
      },
      {
        name: 'Style',
        price: 3800000,
        features: ['All Smart features', '7-inch touchscreen', 'Leather steering wheel']
      },
      {
        name: 'Premium',
        price: 4200000,
        features: ['All Style features', 'Panoramic roof', 'Premium sound system']
      }
    ]
  },
  {
    id: 'sorento',
    name: 'Kia Sorento',
    category: 'crossover',
    price: 4200000,
    image: 'https://images.unsplash.com/photo-1606611013016-969c19d91e91?w=800&q=80',
    fuelConsumption: 8.2,
    engine: '2.4 Gasoline',
    power: 185,
    torque: 237,
    transmission: 'Automatic 8-speed',
    drive: 'AWD/FWD',
    seats: 7,
    trunk: 720,
    trims: [
      {
        name: 'Base',
        price: 4200000,
        features: ['Climate control', 'Cruise control', 'Rearview camera']
      },
      {
        name: 'Deluxe',
        price: 4600000,
        features: ['All Base features', '8-inch touchscreen', 'Heated seats']
      },
      {
        name: 'Prestige',
        price: 5200000,
        features: ['All Deluxe features', 'Sunroof', 'Navigation system']
      }
    ]
  },
  {
    id: 'seltos',
    name: 'Kia Seltos',
    category: 'crossover',
    price: 2800000,
    image: 'https://images.unsplash.com/photo-1606611013016-969c19d91e91?w=800&q=80',
    fuelConsumption: 6.8,
    engine: '1.6 Gasoline',
    power: 121,
    torque: 156,
    transmission: 'Automatic 6-speed',
    drive: 'FWD',
    seats: 5,
    trunk: 430,
    trims: [
      {
        name: 'Executive',
        price: 2800000,
        features: ['Power windows', 'Central locking', 'Air conditioning']
      },
      {
        name: 'Platinum',
        price: 3200000,
        features: ['All Executive features', 'Touchscreen', 'Rear parking sensor']
      }
    ]
  },
  {
    id: 'k5',
    name: 'Kia K5',
    category: 'sedan',
    price: 3800000,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    fuelConsumption: 7.2,
    engine: '2.0 Gasoline',
    power: 155,
    torque: 196,
    transmission: 'Automatic 8-speed',
    drive: 'FWD',
    seats: 5,
    trunk: 520,
    trims: [
      {
        name: 'Classic',
        price: 3800000,
        features: ['Power steering', 'Air conditioning', 'CD player']
      },
      {
        name: 'Comfort',
        price: 4200000,
        features: ['All Classic features', '8-inch display', 'Cruise control']
      },
      {
        name: 'Luxury',
        price: 4800000,
        features: ['All Comfort features', 'Leather interior', 'Premium stereo']
      }
    ]
  },
  {
    id: 'cerato',
    name: 'Kia Cerato',
    category: 'sedan',
    price: 2500000,
    image: 'https://images.unsplash.com/photo-1606611013016-969c19d91e91?w=800&q=80',
    fuelConsumption: 6.5,
    engine: '1.6 Gasoline',
    power: 123,
    torque: 156,
    transmission: 'Automatic 6-speed',
    drive: 'FWD',
    seats: 5,
    trunk: 510,
    trims: [
      {
        name: 'MT',
        price: 2500000,
        features: ['Manual transmission', 'Power steering', 'Air conditioning']
      },
      {
        name: 'AT',
        price: 2800000,
        features: ['Automatic transmission', 'All MT features', 'Touchscreen']
      }
    ]
  },
  {
    id: 'carnival',
    name: 'Kia Carnival',
    category: 'minivan',
    price: 5500000,
    image: 'https://images.unsplash.com/photo-1606611013016-969c19d91e91?w=800&q=80',
    fuelConsumption: 9.2,
    engine: '3.5 Gasoline',
    power: 272,
    torque: 332,
    transmission: 'Automatic 8-speed',
    drive: 'FWD',
    seats: 8,
    trunk: 850,
    trims: [
      {
        name: 'Standard',
        price: 5500000,
        features: ['8 seats', 'Automatic doors', 'Climate control']
      },
      {
        name: 'Deluxe',
        price: 6200000,
        features: ['All Standard features', 'Premium leather', 'Dual sunroofs']
      }
    ]
  },
  {
    id: 'picanto',
    name: 'Kia Picanto',
    category: 'hatchback',
    price: 1800000,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    fuelConsumption: 5.2,
    engine: '1.0 Gasoline',
    power: 66,
    torque: 96,
    transmission: 'Manual 5-speed',
    drive: 'FWD',
    seats: 5,
    trunk: 255,
    trims: [
      {
        name: 'Standard',
        price: 1800000,
        features: ['Power steering', 'Air conditioning', 'Basic audio']
      },
      {
        name: 'Automatic',
        price: 2100000,
        features: ['Automatic transmission', 'All Standard features']
      }
    ]
  }
];
