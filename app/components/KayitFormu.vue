<template>
  <div class="p-4 bg-gray-50 border border-gray-200 rounded-lg mt-6">
    <h3 class="text-xl font-semibold mb-4">Hesaplamayı Kaydet</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="ev_adi" class="block text-sm font-medium text-gray-700">Ev Adı / Başlık</label>
        <input type="text" id="ev_adi" v-model="evAdi" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" placeholder="Örn: Deniz Manzaralı Daire">
      </div>
      <div class="form_group">
        <label for="adres" class="block text-sm font-medium text-gray-700">Adres</label>
        <input type="text" id="adres" v-model="adres" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" placeholder="Sokak, Numara, Şehir">
      </div>
      <div class="form_group">
        <label for="iletisim" class="block text-sm font-medium text-gray-700">İletişim Bilgisi</label>
        <input type="text" id="iletisim" v-model="iletisim" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" placeholder="Telefon numarası veya e-posta">
      </div>
      <div class="form_group">
        <label for="ilan_linki" class="block text-sm font-medium text-gray-700">İlan Linki</label>
        <input type="url" id="ilan_linki" v-model="ilanLinki" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" placeholder="https://...">
      </div>
    </div>
    <div class="mt-4 flex justify-end gap-3">
       <button @click="$emit('cancel')" class="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">İptal</button>
       <button @click="saveCalculation" class="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Kaydet</button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';

const props = defineProps({
  sonuclar: {
    type: Object,
    required: true
  },
  inputs: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['saved', 'cancel']);

const evAdi = ref('');
const adres = ref('');
const iletisim = ref('');
const ilanLinki = ref('');

function saveCalculation() {
  const existingRecords = JSON.parse(localStorage.getItem('savedCalculations') || '[]');
  const newRecord = {
    id: Date.now(),
    kayitTarihi: new Date().toISOString(),
    evAdi: evAdi.value,
    adres: adres.value,
    iletisim: iletisim.value,
    ilanLinki: ilanLinki.value,
    sonuclar: props.sonuclar,
    inputs: props.inputs
  };

  existingRecords.unshift(newRecord); // Add new record to the beginning
  localStorage.setItem('savedCalculations', JSON.stringify(existingRecords));
  
  emit('saved');
}
</script>
