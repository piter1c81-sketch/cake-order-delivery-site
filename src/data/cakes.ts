export interface Cake {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  emoji: string;
  weight: string;
  flavors: string[];
  image?: string;
}

export const cakes: Cake[] = [
  {
    id: 1,
    name: 'Розовая мечта',
    category: 'wedding',
    price: 8500,
    description: 'Элегантный трёхъярусный торт с розовыми цветами из мастики',
    emoji: '🌸',
    weight: '3 кг',
    flavors: ['Ванильный бисквит', 'Клубничный крем']
  },
  {
    id: 2,
    name: 'Единорог',
    category: 'birthday',
    price: 3500,
    description: 'Яркий детский торт с фигуркой единорога',
    emoji: '🦄',
    weight: '2 кг',
    flavors: ['Шоколадный бисквит', 'Ванильный крем']
  },
  {
    id: 3,
    name: 'Корпоративный логотип',
    category: 'corporate',
    price: 5500,
    description: 'Торт с вашим логотипом в корпоративных цветах',
    emoji: '🏢',
    weight: '2.5 кг',
    flavors: ['Медовик', 'Сметанный крем']
  },
  {
    id: 4,
    name: 'Королевский',
    category: 'wedding',
    price: 12000,
    description: 'Роскошный четырёхъярусный торт с золотым декором',
    emoji: '👑',
    weight: '5 кг',
    flavors: ['Красный бархат', 'Сливочный крем']
  },
  {
    id: 5,
    name: 'Тачки',
    category: 'birthday',
    price: 4000,
    description: 'Торт в форме гоночной машины для мальчиков',
    emoji: '🏎️',
    weight: '2 кг',
    flavors: ['Шоколадный бисквит', 'Шоколадный ганаш']
  },
  {
    id: 6,
    name: 'Фруктовый рай',
    category: 'birthday',
    price: 3000,
    description: 'Лёгкий бисквитный торт с натуральными фруктами',
    emoji: '🍓',
    weight: '1.5 кг',
    flavors: ['Бисквит', 'Йогуртовый крем', 'Свежие ягоды']
  },
  {
    id: 7,
    name: 'Классический белый',
    category: 'wedding',
    price: 9500,
    description: 'Минималистичный трёхъярусный торт в белых тонах',
    emoji: '🤍',
    weight: '4 кг',
    flavors: ['Ванильный бисквит', 'Масляный крем']
  },
  {
    id: 8,
    name: 'Юбилей компании',
    category: 'corporate',
    price: 7000,
    description: 'Торт с цифрами и логотипом для празднования юбилея',
    emoji: '🎊',
    weight: '3 кг',
    flavors: ['Наполеон', 'Заварной крем']
  }
];

export const getCakeById = (id: number): Cake | undefined => {
  return cakes.find(cake => cake.id === id);
};

export const getCakesByCategory = (category: string): Cake[] => {
  return cakes.filter(cake => cake.category === category);
};
