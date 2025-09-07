<template>
  <div>
    <div v-if="newRent !== null" class="mt-4 p-4 bg-green-100 rounded-md">
      <h2 class="text-xl font-semibold">Yeni Kira Tutarınız: {{ newRent.toFixed(2) }} TL</h2>
    </div>
    <div v-if="error" class="mt-4 p-4 bg-red-100 text-red-700 rounded-md">
      <p>{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
// newRent ve error prop'larini tanimliyoruz
defineProps({
  newRent: {
    type: Number,
    default: null
  },
  error: {
    type: String,
    default: null
  }
})
</script>
