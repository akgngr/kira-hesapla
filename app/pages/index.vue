<template>
  <div class="container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-8 text-gray-800">Kira Yardımı Hesaplama Aracı</h1>

    <!-- Main Content Area -->
    <div v-if="!viewingKayit">
      <KiraHesaplamaFormu v-if="!showResults" @sonuclar="handleSonuclar" />
    </div>

    <!-- Results and Saving -->
    <div v-if="showResults || viewingKayit">
      <SonucGoster 
        :sonuclar="currentSonuclar" 
        @reset="resetForm" 
        @save="showKayitFormu = true"
      />

      <KayitFormu 
        v-if="showKayitFormu" 
        :sonuclar="currentSonuclar" 
        :inputs="currentInputs" 
        @saved="handleSaved" 
        @cancel="showKayitFormu = false"
      />
    </div>
    
    <!-- Saved Calculations List -->
    <KayitliHesaplar 
      ref="kayitliHesaplarRef" 
      @view="viewKayit" 
      class="mt-8"
    />

  </div>
</template>

<script setup>
import { ref } from 'vue';
import KiraHesaplamaFormu from '~/components/KiraHesaplamaFormu.vue';
import SonucGoster from '~/components/SonucGoster.vue';
import KayitFormu from '~/components/KayitFormu.vue';
import KayitliHesaplar from '~/components/KayitliHesaplar.vue';

const showResults = ref(false);
const showKayitFormu = ref(false);
const currentSonuclar = ref(null);
const currentInputs = ref(null);
const viewingKayit = ref(null); // Holds the saved record being viewed

const kayitliHesaplarRef = ref(null); // To call child component methods

// A new calculation is performed
const handleSonuclar = (data) => {
  currentSonuclar.value = data.results;
  currentInputs.value = data.inputs;
  showResults.value = true;
  viewingKayit.value = null; 
  showKayitFormu.value = false;
  window.scrollTo(0, 0);
};

// A saved record is successfully created
const handleSaved = () => {
  showKayitFormu.value = false;
  // Refresh the list of saved calculations
  if (kayitliHesaplarRef.value) {
    kayitliHesaplarRef.value.loadRecords();
  }
}

// User wants to view a saved record
const viewKayit = (kayit) => {
  currentSonuclar.value = kayit.sonuclar;
  currentInputs.value = kayit.inputs;
  viewingKayit.value = kayit;
  showResults.value = true;
  showKayitFormu.value = false; // Hide save form when viewing
  window.scrollTo(0, 0);
}

// Reset the entire form to its initial state
const resetForm = () => {
  showResults.value = false;
  currentSonuclar.value = null;
  currentInputs.value = null;
  viewingKayit.value = null;
  showKayitFormu.value = false;
}
</script>
