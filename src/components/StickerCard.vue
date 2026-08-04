<template>
  <IonCard>
    <img :src="sticker.image" :alt="sticker.player" />

    <IonCardHeader>
      <IonCardTitle>
        {{ sticker.player }}
      </IonCardTitle>

      <IonCardSubtitle>
        {{ sticker.country }}
      </IonCardSubtitle>
    </IonCardHeader>

    <IonCardContent>
      <div class="rarity-row">
        <IonBadge :color="rarityColor">{{ sticker.rarity }}</IonBadge>
      </div>

      <IonButton
        expand="block"
        :color="sticker.collected ? 'success' : 'medium'"
        @click="$emit('toggle', sticker.id)"
      >
        {{ sticker.collected ? 'Coletada' : 'Marcar como Coletada' }}
      </IonButton>
    </IonCardContent>
  </IonCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { IonBadge } from '@ionic/vue'
import type { Sticker } from '@/data/stickers'

const props = defineProps<{
  sticker: Sticker
}>()

defineEmits(['toggle'])

const rarityColor = computed(() => {
  if (props.sticker.rarity === 'Rara') {
    return 'warning'
  }

  if (props.sticker.rarity === 'Brilhante') {
    return 'tertiary'
  }

  return 'medium'
})
</script>

<style scoped>
.rarity-row {
  margin-bottom: 12px;
}
</style>