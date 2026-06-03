import { ref, computed } from 'vue'
import { stickers } from '../data/stickers'

const allStickers = ref(stickers)

export function useAlbum() {

  const search = ref('')
  const filter = ref('all')

  const toggleCollected = (id: number) => {

    const sticker = allStickers.value.find(
      item => item.id === id
    )

    if (sticker) {
      sticker.collected = !sticker.collected
    }
  }

  const filteredStickers = computed(() => {

    let result = [...allStickers.value]

    if (search.value) {

      result = result.filter(item =>
        item.player
          .toLowerCase()
          .includes(search.value.toLowerCase()) ||
        item.country
          .toLowerCase()
          .includes(search.value.toLowerCase())
      )
    }

    if (filter.value === 'collected') {
      result = result.filter(item => item.collected)
    }

    if (filter.value === 'pending') {
      result = result.filter(item => !item.collected)
    }

    return result
  })

  const collectedCount = computed(() =>
    allStickers.value.filter(
      item => item.collected
    ).length
  )

  return {
    search,
    filter,
    filteredStickers,
    collectedCount,
    toggleCollected,
    allStickers
  }
}