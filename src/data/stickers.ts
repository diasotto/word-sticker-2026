export type StickerRarity = 'Comum' | 'Rara' | 'Brilhante'

export interface Sticker {
  id: number
  player: string
  country: string
  image: string
  rarity: StickerRarity
  collected?: boolean
}

export const stickers: Sticker[] = [
  {
    id: 1,
    player: 'Neymar Jr',
    country: 'Brasil',
    image: 'https://i.pravatar.cc/300?img=1',
    rarity: 'Comum'
  },
  {
    id: 2,
    player: 'Vinicius Jr',
    country: 'Brasil',
    image: 'https://i.pravatar.cc/300?img=2',
    rarity: 'Rara'
  },
  {
    id: 3,
    player: 'Lionel Messi',
    country: 'Argentina',
    image: 'https://i.pravatar.cc/300?img=3',
    rarity: 'Brilhante'
  },
  {
    id: 4,
    player: 'Mbappé',
    country: 'França',
    image: 'https://i.pravatar.cc/300?img=4',
    rarity: 'Rara'
  },
  {
    id: 5,
    player: 'Cristiano Ronaldo',
    country: 'Portugal',
    image: 'https://i.pravatar.cc/300?img=5',
    rarity: 'Comum'
  },
  {
    id: 6,
    player: 'Haaland',
    country: 'Noruega',
    image: 'https://i.pravatar.cc/300?img=6',
    rarity: 'Rara'
  },
  {
    id: 7,
    player: 'Bellingham',
    country: 'Inglaterra',
    image: 'https://i.pravatar.cc/300?img=7',
    rarity: 'Comum'
  },
  {
    id: 8,
    player: 'Musiala',
    country: 'Alemanha',
    image: 'https://i.pravatar.cc/300?img=8',
    rarity: 'Brilhante'
  }
]