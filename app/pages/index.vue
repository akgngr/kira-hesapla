<template>
  <div class="container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-8">Kira Artış Oranı Hesaplama</h1>

    <!-- Hesaplama Formu Bileşeni -->
    <KiraHesaplamaFormu @calculate="handleCalculation" />

    <!-- Sonuç Gösterme Bileşeni -->
    <SonucGoster :new-rent="newRent" :error="error" />

  </div>
</template>

<script setup>
import { ref } from 'vue'
import KiraHesaplamaFormu from '@/components/KiraHesaplamaFormu.vue'
import SonucGoster from '@/components/SonucGoster.vue'

// State degiskenleri
const newRent = ref(null)
const error = ref(null)

// Formdan gelen 'calculate' event'ini isleyen fonksiyon
const handleCalculation = async (data) => {
  error.value = null
  newRent.value = null
  try {
    const response = await $fetch('/api/calculate', {
      method: 'POST',
      body: { rent: data.rent, increase: data.increase }
    })
    newRent.value = response.newRent
  } catch (e) {
    error.value = 'Hesaplama sırasında bir hata oluştu: ' + (e.data ? e.data.statusMessage : e.message)
  }
}
</script>
