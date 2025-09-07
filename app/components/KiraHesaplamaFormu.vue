<template>
  <div class="space-y-4">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="yerler" class="block text-sm font-medium text-gray-700">Bölge</label>
        <select id="yerler" v-model="selectedBolge" @change="updateKiraBilgileri"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border">
          <option value="" disabled>Lütfen seçin</option>
          <optgroup v-for="(bolge, bolgeKey) in bolgeler" :key="bolgeKey" :label="bolge.name">
            <option v-for="(koyName, koyKey) in bolge.koyler" :key="koyKey" :value="bolgeKey">
              {{ koyName }}
            </option>
          </optgroup>
        </select>
      </div>
      <div class="form_group">
        <label for="kisi_sayisi" class="block text-sm font-medium text-gray-700">Kişi Sayısı</label>
        <input type="number" id="kisi_sayisi" v-model.number="kisiSayisi" @input="updateKiraBilgileri"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
      </div>
    </div>
    <div id="bilgiAlani" v-if="gerekliQm && kiraUcreti" class="p-4 bg-blue-100 border-l-4 border-blue-500 text-blue-700">
      <p>Gerekli Metrekare: <span id="gerekliQm" class="font-bold">{{ gerekliQm }} m²</span></p>
      <p>Kira Ücreti: <span id="kiraUcreti" class="font-bold">{{ kiraUcreti }} EURO (Kaltmiete + Nebenkosten)</span></p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="landlord_kaltmiete" class="block text-sm font-medium text-gray-700">Ev Sahibi Kaltmiete</label>
        <input type="number" id="landlord_kaltmiete" v-model.number="landlordKaltmiete"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
      </div>
      <div class="form_group">
        <label for="warmmiete_input" class="block text-sm font-medium text-gray-700">Warmmiete</label>
        <input type="number" id="warmmiete_input" v-model.number="warmmieteInput"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
      </div>
    </div>
    <div class="form_group">
        <label for="deposit" class="block text-sm font-medium text-gray-700">Depozito</label>
        <input type="number" id="deposit" v-model.number="deposit"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
    </div>

    <!-- Ev Sahibi Değerleri (İsteğe Bağlı) -->
    <div class="p-4 my-4 bg-gray-50 border rounded-md">
      <h3 class="text-lg font-medium text-gray-800 mb-3">İsteğe Bağlı: Ev Sahibi Değerleri</h3>
      <p class="text-sm text-gray-600 mb-4">Eğer ev sahibi standart dışı bir Nebenkosten veya Heizung bedeli belirttiyse, buraya girin. Boş bırakırsanız, standart metrekare çarpımı kullanılır.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form_group">
          <label for="landlord_nebenkosten" class="block text-sm font-medium text-gray-700">Ev Sahibi Nebenkosten</label>
          <input type="number" id="landlord_nebenkosten" v-model.number="landlordNebenkosten"
            class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
        </div>
        <div class="form_group">
          <label for="landlord_heizung" class="block text-sm font-medium text-gray-700">Ev Sahibi Heizung</label>
          <input type="number" id="landlord_heizung" v-model.number="landlordHeizung"
            class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
        </div>
      </div>
    </div>

    <div class="form_group">
      <label for="house_qm" class="block text-sm font-medium text-gray-700">Evin Metrekaresi (m²)</label>
      <input type="number" id="house_qm" v-model.number="houseQm"
        class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="nebenkosten_multiplier" class="block text-sm font-medium text-gray-700">Nebenkosten Çarpanı</label>
        <input type="number" id="nebenkosten_multiplier" v-model.number="nebenkostenMultiplier"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
      </div>
      <div class="form_group">
        <label for="heisung_multiplier" class="block text-sm font-medium text-gray-700">Heizung Çarpanı</label>
        <input type="number" id="heisung_multiplier" v-model.number="heizungMultiplier"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border" />
      </div>
    </div>
    <button id="hesapla" @click="hesapla" :disabled="!isFormValid"
      class="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white"
      :class="{ 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500': isFormValid, 'bg-gray-400 cursor-not-allowed': !isFormValid }">
      Hesapla
    </button>
  </div>
</template>

<script setup>
import { ref, computed, defineEmits } from 'vue';
import { bolgeler } from '~/data/bolgeler';

const emit = defineEmits(['sonuclar']);

const selectedBolge = ref('');
const kisiSayisi = ref(1);
const houseQm = ref(50);
const nebenkostenMultiplier = ref(2.4);
const heizungMultiplier = ref(2.4);
const landlordKaltmiete = ref(null);
const warmmieteInput = ref(null);
const deposit = ref(null);
const landlordNebenkosten = ref(null);
const landlordHeizung = ref(null);

const gerekliQm = ref(null);
const kiraUcreti = ref(null);

const isFormValid = computed(() => {
  return selectedBolge.value &&
    kisiSayisi.value > 0 &&
    houseQm.value > 0 &&
    nebenkostenMultiplier.value > 0 &&
    heizungMultiplier.value > 0;
});

function updateKiraBilgileri() {
  if (!selectedBolge.value) {
    gerekliQm.value = null;
    kiraUcreti.value = null;
    return;
  }
  const bolgeData = bolgeler[selectedBolge.value];
  if (!bolgeData || !kisiSayisi.value || kisiSayisi.value < 1) {
    gerekliQm.value = null;
    kiraUcreti.value = null;
    return;
  }

  let uygunUcretBilgisi;
  if (kisiSayisi.value <= 5) {
    const kisiKey = kisiSayisi.value === 1 ? '1_person' : `${kisiSayisi.value}_personen`;
    uygunUcretBilgisi = bolgeData.ucretler[kisiKey];
  } else {
    const baslangicUcreti = bolgeData.ucretler['5_personen'];
    const ekKisiSayisi = kisiSayisi.value - 5;
    const ekUcret = bolgeData.ucretler.zuschlag_jede_weitere_person.betrag * ekKisiSayisi;
    const ekQm = bolgeData.ucretler.zuschlag_jede_weitere_person.qm * ekKisiSayisi;
    uygunUcretBilgisi = {
      betrag: baslangicUcreti.betrag + ekUcret,
      qm: baslangicUcreti.qm + ekQm,
    };
  }

  if (uygunUcretBilgisi) {
    gerekliQm.value = uygunUcretBilgisi.qm;
    kiraUcreti.value = uygunUcretBilgisi.betrag;
  } else {
    gerekliQm.value = null;
    kiraUcreti.value = null;
  }
}

async function hesapla() {
  if (!isFormValid.value) {
    return;
  }

  const inputs = {
    selectedBolge: selectedBolge.value,
    kisiSayisi: kisiSayisi.value,
    houseQm: houseQm.value,
    nebenkostenMultiplier: nebenkostenMultiplier.value,
    heizungMultiplier: heizungMultiplier.value,
    landlordKaltmiete: landlordKaltmiete.value,
    warmmieteInput: warmmieteInput.value,
    deposit: deposit.value,
    landlordNebenkosten: landlordNebenkosten.value,
    landlordHeizung: landlordHeizung.value,
    gerekliQm: gerekliQm.value,
    kiraUcreti: kiraUcreti.value
  };

  try {
    const results = await $fetch('/api/hesapla', {
      method: 'POST',
      body: {
        houseQm: houseQm.value,
        nebenkostenMultiplier: nebenkostenMultiplier.value,
        heizungMultiplier: heizungMultiplier.value,
        landlordKaltmiete: landlordKaltmiete.value,
        warmmieteInput: warmmieteInput.value,
        deposit: deposit.value,
        izinVerilenKira: kiraUcreti.value,
        landlordNebenkosten: landlordNebenkosten.value,
        landlordHeizung: landlordHeizung.value,
      }
    });
    emit('sonuclar', { results, inputs });
  } catch (err) {
    console.error('API call failed:', err);
    // Optionally, emit an error to the parent to display a message
  }
}

updateKiraBilgileri();
</script>
