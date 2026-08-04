import { computed, ref, watch } from 'vue'
import { useAuth } from './useAuth'
import { getCollectedCount, getStatistics, getStickersForUser, toggleStickerCollection } from '@/services/database'

const allStickers = ref<any[]>([])

export function useAlbum() {
  const { user } = useAuth()
  const search = ref('')
  const filter = ref<'all' | 'collected' | 'pending'>('all')
  const loading = ref(false)
  const collectedCount = ref(0)
  const stats = ref({
    totalCollected: 0,
    totalStickers: 0,
    completionPercent: 0,
    commonCollected: 0,
    rareCollected: 0,
    brilliantCollected: 0
  })

  const loadStickers = async () => {
    if (!user.value.id) {
      allStickers.value = []
      collectedCount.value = 0
      return
    }

    loading.value = true
    const result = await getStickersForUser(user.value.id, { search: search.value, filter: filter.value })
    allStickers.value = result
    collectedCount.value = await getCollectedCount(user.value.id)
    stats.value = await getStatistics(user.value.id)
    loading.value = false
  }

  const toggleCollected = async (id: number) => {
    if (!user.value.id) {
      return false
    }

    const changed = await toggleStickerCollection(user.value.id, id)
    await loadStickers()
    return changed
  }

  watch([search, filter, user], async () => {
    await loadStickers()
  }, { immediate: true })

  const filteredStickers = computed(() => [...allStickers.value])

  return {
    search,
    filter,
    filteredStickers,
    collectedCount,
    stats,
    loading,
    toggleCollected,
    allStickers,
    loadStickers
  }
}