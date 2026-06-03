export interface Sticker {
  id: number
  player: string
  country: string
  image: string
  collected: boolean
}

export const stickers: Sticker[] = [
  {
    id: 1,
    player: 'Neymar Jr',
    country: 'Brasil',
    image: 'https://i.pravatar.cc/300?img=1',
    collected: false
  },
  {
    id: 2,
    player: 'Vinicius Jr',
    country: 'Brasil',
    image: 'https://i.pravatar.cc/300?img=2',
    collected: false
  },
  {
    id: 3,
    player: 'Lionel Messi',
    country: 'Argentina',
    image: 'https://i.pravatar.cc/300?img=3',
    collected: false
  },
  {
    id: 4,
    player: 'Mbappé',
    country: 'França',
    image: 'https://i.pravatar.cc/300?img=4',
    collected: false
  },
  {
    id: 5,
    player: 'Cristiano Ronaldo',
    country: 'Portugal',
    image: 'https://i.pravatar.cc/300?img=5',
    collected: false
  },
  {
    id: 6,
    player: 'Haaland',
    country: 'Noruega',
    image: 'https://i.pravatar.cc/300?img=6',
    collected: false
  },
  {
    id: 7,
    player: 'Bellingham',
    country: 'Inglaterra',
    image: 'https://i.pravatar.cc/300?img=7',
    collected: false
  },
  {
    id: 8,
    player: 'Musiala',
    country: 'Alemanha',
    image: 'https://i.pravatar.cc/300?img=8',
    collected: false
  }
]