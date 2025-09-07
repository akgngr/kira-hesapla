<template>
  <div v-if="sonuclar" class="p-4 bg-green-100 border-l-4 border-green-500 text-green-700">
    <h2 class="text-2xl font-bold mb-4">Hesaplama Sonuçları</h2>

    <div id="accordion-collapse" data-accordion="collapse">
      <h2 id="accordion-collapse-heading-1">
        <button type="button" class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 rounded-t-xl focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3" @click="toggleAccordion(1)" :aria-expanded="openAccordion === 1" aria-controls="accordion-collapse-body-1">
          <span>Senaryo 1: Jobcenter'ın Verdiği Toplam Kiraya Göre Hesaplama</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
          </svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-1" v-show="openAccordion === 1" aria-labelledby="accordion-collapse-heading-1">
        <div class="p-5 border border-b-0 border-gray-200 dark:border-gray-700 dark:bg-gray-900">
          <p>Bu senaryo, Jobcenter'ın verdiği toplam kira bedelinden yola çıkarak bir hesaplama yapar.</p>
          <ul class="list-disc pl-5 mt-2">
            <li><strong>Toplam İzin Verilen Kira:</strong> {{ sonuclar.izinVerilenKira }} EURO</li>
            <li><strong>Toplam Heizung:</strong> {{ sonuclar.toplamHeizung }} EURO</li>
            <li><strong>Nebenkosten:</strong> {{ sonuclar.toplamNebenkosten }} EURO</li>
            <li><strong>Kaltmiete:</strong> {{ sonuclar.kaltmiete }} EURO</li>
            <li><strong>Warmmiete:</strong> {{ sonuclar.warmmiete }} EURO</li>
            <li v-if="sonuclar.deposit"><strong>Depozito:</strong> {{ sonuclar.deposit }} EURO</li>
          </ul>
        </div>
      </div>
      <h2 id="accordion-collapse-heading-2">
        <button type="button" class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-gray-200 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3" @click="toggleAccordion(2)" :aria-expanded="openAccordion === 2" aria-controls="accordion-collapse-body-2">
          <span>Senaryo 2: Ev Sahibinin Verdiği Bilgilere Göre Hesaplama</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
          </svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-2" v-show="openAccordion === 2" aria-labelledby="accordion-collapse-heading-2">
        <div class="p-5 border border-t-0 border-gray-200 dark:border-gray-700">
          <p>Bu senaryo, ev sahibinin verdiği "Warmmiete" bilgisine göre bir hesaplama yapar ve "Nebenkosten"i bu değerden türetir.</p>
           <ul class="list-disc pl-5 mt-2">
            <li><strong>Warmmiete (Ev Sahibi):</strong> {{ sonuclar.warmmieteInput }} EURO</li>
            <li><strong>Kaltmiete (Ev Sahibi):</strong> {{ sonuclar.landlordKaltmiete }} EURO</li>
            <li><strong>Toplam Heizung:</strong> 120 EURO</li>
            <li><strong>Nebenkosten:</strong> {{ (sonuclar.warmmieteInput - sonuclar.landlordKaltmiete - 120).toFixed(2) }} EURO</li>
          </ul>
        </div>
      </div>
    </div>

    <button @click="$emit('reset')" class="mt-4 w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
      Yeni Hesap Yap
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  sonuclar: Object,
});

defineEmits(['reset']);

const openAccordion = ref(1);

const toggleAccordion = (id) => {
  openAccordion.value = openAccordion.value === id ? 0 : id;
};
</script>