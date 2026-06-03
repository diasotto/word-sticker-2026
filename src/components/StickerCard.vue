<template>

  <IonCard>

    <img
      :src="sticker.image"
      :alt="sticker.player"
    />

    <IonCardHeader>

      <IonCardTitle>
        {{ sticker.player }}
      </IonCardTitle>

      <IonCardSubtitle>
        {{ sticker.country }}
      </IonCardSubtitle>

    </IonCardHeader>

    <IonCardContent>

      <IonButton
        expand="block"
        :color="sticker.collected ? 'success' : 'medium'"
        @click="$emit('toggle', sticker.id)"
      >

        {{
          sticker.collected
            ? 'Coletada'
            : 'Marcar como Coletada'
        }}

      </IonButton>

    </IonCardContent>

  </IonCard>

</template>

<script setup lang="ts">

defineProps({
  sticker: {
    type: Object,
    required: true
  }
})

defineEmits(['toggle'])

</script>