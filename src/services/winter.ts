import type { CollectionEntry, Pet, Rarity } from '../types';

type WinterEgg = {
  id: string;
  eggName: string;
  petName: string;
  price: number;
  rarity: Rarity;
  artSeed: number;
  description: string;
};

export const WINTER_EGGS = [
  { id: 'winter-snowball', eggName: 'Снежное яйцо', petName: 'Снежок', price: 25, rarity: 'Обычная', artSeed: 9101, description: 'Катает снежки и прячет их в сугробах, чтобы устроить весёлую игру.' },
  { id: 'winter-ginger', eggName: 'Пряничное яйцо', petName: 'Пряничный лис', price: 35, rarity: 'Необычная', artSeed: 9102, description: 'Рисует сахарной глазурью узоры и пахнет корицей.' },
  { id: 'winter-lantern', eggName: 'Фонарное яйцо', petName: 'Лесной эльф', price: 45, rarity: 'Редкая', artSeed: 9103, description: 'Зажигает золотые огоньки, чтобы никто не потерял дорогу в снегопад.' },
  { id: 'winter-bell', eggName: 'Звонкое яйцо', petName: 'Оленёнок', price: 55, rarity: 'Эпическая', artSeed: 9104, description: 'Отбивает праздничную мелодию и зовёт друзей танцевать.' },
  { id: 'winter-aurora', eggName: 'Яйцо сияния', petName: 'Зимняя сова', price: 65, rarity: 'Легендарная', artSeed: 9105, description: 'Взмахивает крыльями и оставляет за собой ленты северного сияния.' },
] as const satisfies readonly WinterEgg[];

export const WINTER_QUEST_TITLE = 'Собери зимних питомцев';
export const WINTER_QUEST_COINS = 150;
export const WINTER_QUEST_REWARD_ID = 'quest-reward:winter-pets';

export function winterPetCount(collection: Record<string, CollectionEntry>): number {
  return WINTER_EGGS.filter(({ id }) => collection[id]?.status === 'owned').length;
}

export function buildWinterPets(createdAt: string): Pet[] {
  return WINTER_EGGS.map(({ id, petName, rarity, artSeed, description }) => ({
    id,
    name: petName,
    rarity,
    category: 'Праздничные',
    description,
    imageUrl: null,
    artSeed,
    source: 'catalog',
    isDemo: false,
    catalogOrigin: 'Зимний праздник',
    sourceVerified: true,
    createdAt,
  }));
}
