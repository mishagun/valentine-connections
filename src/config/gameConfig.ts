import type { GameConfig } from '../types/game';

export const MAX_MISTAKES = 4;
export const SELECTION_SIZE = 4;

export const GAME_CONFIG: GameConfig = {
  title: "Special Valentine's Day Connections for Масечка",
  winMessage1: 'Самое лучшее это делать вещи вместе!',
  winMessage2: 'Будешь моей валентинкой??',
  valentinePhoto: '/images/valentine-photo.jpg',
  categories: [
    {
      id: 'sport',
      name: 'Спорт Вместе',
      difficulty: 'yellow',
      itemIds: ['sport_1', 'sport_2', 'sport_3', 'sport_4']
    },
    {
      id: 'tongue',
      name: 'Язычки',
      difficulty: 'green',
      itemIds: ['tongue_1', 'tongue_2', 'tongue_3', 'tongue_4']
    },
    {
      id: 'travel',
      name: 'Поездочки',
      difficulty: 'blue',
      itemIds: ['travel_1', 'travel_2', 'travel_3', 'travel_4']
    },
    {
      id: 'bed',
      name: 'Baby join me in bed',
      difficulty: 'purple',
      itemIds: ['bed_1', 'bed_2', 'bed_3', 'bed_4']
    }
  ],
  items: [
    { id: 'sport_1', categoryId: 'sport', type: 'picture', content: '/images/valentine/sport1.jpg' },
    { id: 'sport_2', categoryId: 'sport', type: 'picture', content: '/images/valentine/sport2.jpg' },
    { id: 'sport_3', categoryId: 'sport', type: 'picture', content: '/images/valentine/sport3.jpg' },
    { id: 'sport_4', categoryId: 'sport', type: 'picture', content: '/images/valentine/sport4.jpg' },
    { id: 'tongue_1', categoryId: 'tongue', type: 'picture', content: '/images/valentine/tongue1.jpg' },
    { id: 'tongue_2', categoryId: 'tongue', type: 'picture', content: '/images/valentine/tongue2.jpg' },
    { id: 'tongue_3', categoryId: 'tongue', type: 'picture', content: '/images/valentine/tongue3.jpg' },
    { id: 'tongue_4', categoryId: 'tongue', type: 'picture', content: '/images/valentine/tongue4.jpg' },
    { id: 'travel_1', categoryId: 'travel', type: 'picture', content: '/images/valentine/travel1.jpg' },
    { id: 'travel_2', categoryId: 'travel', type: 'picture', content: '/images/valentine/travel2.jpg' },
    { id: 'travel_3', categoryId: 'travel', type: 'picture', content: '/images/valentine/travel3.jpg' },
    { id: 'travel_4', categoryId: 'travel', type: 'picture', content: '/images/valentine/travel4.jpg' },
    { id: 'bed_1', categoryId: 'bed', type: 'picture', content: '/images/valentine/bed1.jpg' },
    { id: 'bed_2', categoryId: 'bed', type: 'picture', content: '/images/valentine/bed2.jpg' },
    { id: 'bed_3', categoryId: 'bed', type: 'picture', content: '/images/valentine/bed3.jpg' },
    { id: 'bed_4', categoryId: 'bed', type: 'picture', content: '/images/valentine/bed4.jpg' }
  ]
};
