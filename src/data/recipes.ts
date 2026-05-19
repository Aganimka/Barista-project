export interface Step {
  time: number; // in seconds
  action: string;
  description: string;
}

export interface Recipe {
  id: string;
  name: string;
  method: string;
  description: string;
  ratio: number; // water per 1g of coffee
  defaultCoffee: number; // in grams
  temp: number; // celsius
  grind: string;
  image: string;
  steps: Step[];
}

export const recipes: Recipe[] = [
  {
    id: 'v60-classic',
    name: 'V60 Classic (4:6 Method)',
    method: 'Hario V60',
    description: 'Метод Касуя Тецу. Позволяет регулировать сладость и кислотность.',
    ratio: 15,
    defaultCoffee: 20,
    temp: 92,
    grind: 'Средне-грубый',
    image: new URL('/v60.jpg', import.meta.url).href,
    steps: [
      { time: 0, action: 'Первое вливание', description: 'Влейте 60г воды для цветения.' },
      { time: 45, action: 'Второе вливание', description: 'Влейте еще 60г воды.' },
      { time: 90, action: 'Третье вливание', description: 'Влейте 60г воды для баланса.' },
      { time: 135, action: 'Четвертое вливание', description: 'Влейте 60г воды.' },
      { time: 180, action: 'Пятое вливание', description: 'Последние 60г воды.' },
    ]
  },
  {
    id: 'aeropress-inverted',
    name: 'AeroPress Inverted',
    method: 'AeroPress',
    description: 'Насыщенный и чистый вкус с использованием инвертированного метода.',
    ratio: 14,
    defaultCoffee: 15,
    temp: 85,
    grind: 'Средне-мелкий',
    image: new URL('/aeropress.jpg', import.meta.url).href,
    steps: [
      { time: 0, action: 'Предсмачивание', description: 'Влейте 30г воды и перемешайте.' },
      { time: 30, action: 'Основное вливание', description: 'Долейте до 210г.' },
      { time: 60, action: 'Настаивание', description: 'Закройте фильтр и подождите.' },
      { time: 100, action: 'Переворот и продавливание', description: 'Аккуратно продавите в течение 30 секунд.' },
    ]
  },
  {
    id: 'chemex-clean',
    name: 'Chemex Bright',
    method: 'Chemex',
    description: 'Идеально чистый вкус благодаря толстым фильтрам.',
    ratio: 16,
    defaultCoffee: 30,
    temp: 94,
    grind: 'Грубый',
    image: new URL('/chemex.jpg', import.meta.url).href,
    steps: [
      { time: 0, action: 'Цветение', description: 'Влейте 60г воды и перемешайте.' },
      { time: 45, action: 'Первое вливание', description: 'Медленно влейте до 250г.' },
      { time: 120, action: 'Второе вливание', description: 'Долейте до 480г.' },
      { time: 240, action: 'Завершение', description: 'Дождитесь полного стекания воды.' },
    ]
  }
];
