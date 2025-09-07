<template>
  <div class="space-y-4">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="yerler" class="block text-sm font-medium text-gray-700">Bölge</label>
        <select id="yerler" v-model="selectedBolge" @change="updateKiraBilgileri"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
          <option v-for="(bolge, key) in bolgeler" :key="key" :value="key">
            {{ bolge.name }}
          </option>
        </select>
      </div>
      <div class="form_group">
        <label for="kisi_sayisi" class="block text-sm font-medium text-gray-700">Kişi Sayısı</label>
        <input type="number" id="kisi_sayisi" v-model.number="kisiSayisi" @input="updateKiraBilgileri"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
      </div>
    </div>
    <div id="bilgiAlani" v-if="gerekliQm && kiraUcreti" class="p-4 bg-blue-100 border-l-4 border-blue-500 text-blue-700">
      <p>Gerekli Metrekare: <span id="gerekliQm" class="font-bold">{{ gerekliQm }} m²</span></p>
      <p>Kira Ücreti: <span id="kiraUcreti" class="font-bold">{{ kiraUcreti }} EURO (Kaltmiete + Nebenkosten)</span></p>
    </div>
    <div class="form_group">
      <label for="house_qm" class="block text-sm font-medium text-gray-700">Evin Metrekaresi (m²)</label>
      <input type="number" id="house_qm" v-model.number="houseQm"
        class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form_group">
        <label for="nebenkosten_multiplier" class="block text-sm font-medium text-gray-700">Nebenkosten Çarpanı</label>
        <input type="number" id="nebenkosten_multiplier" v-model.number="nebenkostenMultiplier"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
      </div>
      <div class="form_group">
        <label for="heisung_multiplier" class="block text-sm font-medium text-gray-700">Heizung Çarpanı</label>
        <input type="number" id="heisung_multiplier" v-model.number="heizungMultiplier"
          class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
      </div>
    </div>
    <button id="hesapla" @click="hesapla"
      class="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
      Hesapla
    </button>

    <SonucGoster v-if="sonuclar" :sonuclar="sonuclar" @reset="resetForm" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { bolgeler } from '~/data/bolgeler';
import SonucGoster from './SonucGoster.vue';

const selectedBolge = ref('raum_sud');
const kisiSayisi = ref(1);
const houseQm = ref(50);
const nebenkostenMultiplier = ref(2.4);
const heizungMultiplier = ref(2.4);

const gerekliQm = ref(null);
const kiraUcreti = ref(null);

const sonuclar = ref(null);

function updateKiraBilgileri() {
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


function hesapla() {
  if (!houseQm.value || !kiraUcreti.value || !nebenkostenMultiplier.value || !heizungMultiplier.value) {
    alert('Lütfen tüm alanları doldurun.');
    return;
  }

  const toplamNebenkosten = houseQm.value * nebenkostenMultiplier.value;
  const toplamHeizung = houseQm.value * heizungMultiplier.value;
  const kaltmiete = kiraUcreti.value - toplamNebenkosten;
  const warmmiete = kaltmiete + toplamHeizung + toplamNebenkosten;

  sonuclar.value = {
    toplamNebenkosten: toplamNebenkosten.toFixed(2),
    toplamHeizung: toplamHeizung.toFixed(2),
    kaltmiete: kaltmiete.toFixed(2),
    warmmiete: warmmiete.toFixed(2)
  };
}

function resetForm() {
  selectedBolge.value = 'raum_sud';
  kisiSayisi.value = 1;
  houseQm.value = 50;
  nebenkostenMultiplier.value = 2.4;
  heizungMultiplier.value = 2.4;
  sonuclar.value = null;
  updateKiraBilgileri();
}

updateKiraBilgileri();
</script>
