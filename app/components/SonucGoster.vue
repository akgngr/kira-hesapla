<template>
  <div v-if="sonuclar" class="p-4 bg-blue-50 border-l-4 border-blue-400 text-gray-800">
    <h2 class="text-2xl font-bold mb-4">Hesaplama Sonuçları</h2>

    <div id="accordion-collapse" data-accordion="collapse">
      <!-- Senaryo 1: Genel Durum -->
      <h2 id="accordion-collapse-heading-1">
        <button type="button" class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 rounded-t-xl focus:ring-4 focus:ring-gray-200 hover:bg-gray-100 gap-3" @click="toggleAccordion(1)" :aria-expanded="openAccordion === 1" aria-controls="accordion-collapse-body-1">
          <span>Senaryo 1: Jobcenter Standartlarına Göre Genel Durum</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/></svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-1" v-show="openAccordion === 1" aria-labelledby="accordion-collapse-heading-1">
        <div class="p-5 border border-b-0 border-gray-200 bg-white">
           <p class="text-sm text-gray-600 mb-3">Bu bölüm, Jobcenter'ın kabul ettiği standart (makul) giderlere göre hesaplanan temel değerleri gösterir.</p>
          <ul class="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Jobcenter İzin Verilen Bruttokaltmiete:</strong> {{ sonuclar.izinVerilenKira?.toFixed(2) }} €</li>
            <li class="font-bold text-blue-800 bg-blue-100 p-2 rounded"><strong>Jobcenter'ın Kaltmiete İçin Ayırdığı Bütçe:</strong> {{ Math.max(0, sonuclar.izinVerilenKira - sonuclar.toplamNebenkosten).toFixed(2) }} €</li>
            <li><strong>Standart Nebenkosten (Makul Gider):</strong> {{ sonuclar.toplamNebenkosten?.toFixed(2) }} €</li>
            <li><strong>Standart Heizung (Makul Gider):</strong> {{ sonuclar.toplamHeizung?.toFixed(2) }} €</li>
            <li class="mt-2">
              <strong>Hesaplanan Ev Kaltmiete'si:</strong> {{ sonuclar.kaltmiete?.toFixed(2) }} €
              <div class="p-2 mt-1 bg-gray-100 border-l-4 border-gray-500 text-gray-800 text-sm">
                 <p v-if="sonuclar.kaltmieteSource === 'landlord'"><strong>Kaynak:</strong> Ev sahibi Kaltmiete'si temel alındı.</p>
                 <p v-if="sonuclar.kaltmieteSource === 'warmmiete'"><strong>Kaynak:</strong> Girdiğiniz Warmmiete'den standart giderler düşülerek hesaplandı.</p>
                 <p v-if="sonuclar.kaltmieteSource === 'jobcenter'"><strong>Kaynak:</strong> Jobcenter limiti ve standart giderlere göre belirlendi.</p>
              </div>
            </li>
            <li class="font-bold text-orange-800 bg-orange-100 p-2 rounded mt-2"><strong>Muhtemel Depozito (Kaltmiete x 3):</strong> {{ (sonuclar.kaltmiete * 3).toFixed(2) }} €</li>
          </ul>
          <div v-if="toplamCeptenOdenecek > 0" class="mt-4 p-3 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 text-sm">
              <p><strong>Uyarı:</strong> Evinizin masrafları Jobcenter limitlerini aşıyor veya ev sahibi standart dışı bir bedel talep ediyor. Cebinizden ödemeniz gereken toplam tutar için <strong>Senaryo 3</strong>'e bakınız.</p>
          </div>
        </div>
      </div>

      <!-- Senaryo 2: Ev Sahibi Değerleri Analizi -->
      <h2 id="accordion-collapse-heading-2">
         <button type="button" class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-gray-200 focus:ring-4 focus:ring-gray-200 hover:bg-gray-100 gap-3" @click="toggleAccordion(2)" :aria-expanded="openAccordion === 2" aria-controls="accordion-collapse-body-2">
          <span>Senaryo 2: Ev Sahibi Değerleri Analizi</span>
           <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/></svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-2" v-show="openAccordion === 2" aria-labelledby="accordion-collapse-heading-2">
        <div class="p-5 border border-t-0 border-gray-200">
           <div v-if="sonuclar.costsEstimated" class="p-3 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50" role="alert">
            <span class="font-medium">Tahmin Edilen Giderler:</span> Nebenkosten ve Heizung belirtilmediği için, girdiğiniz Kaltmiete ve Warmmiete arasındaki farka göre tahmini olarak hesaplanmıştır.
          </div>

          <p class="text-sm mb-3">Bu bölüm, ev sahibinin talep ettiği giderler ile Jobcenter'ın standart kabul ettiği makul giderleri karşılaştırır.</p>
          <div v-if="sonuclar.landlordNebenkosten > 0 || sonuclar.landlordHeizung > 0" class="space-y-3">
            <div v-if="sonuclar.landlordNebenkosten > 0" class="p-3 rounded-lg border" :class="{'bg-red-50 border-red-200': sonuclar.nebenkostenFarki > 0, 'bg-green-50 border-green-200': sonuclar.nebenkostenFarki <= 0}">
                <h4 class="font-semibold text-gray-800">Nebenkosten Karşılaştırması</h4>
                <ul class="text-sm space-y-1 mt-2">
                    <li class="flex justify-between"><span>Ev Sahibi Talebi:</span> <strong>{{ sonuclar.landlordNebenkosten.toFixed(2) }} €</strong></li>
                    <li class="flex justify-between"><span>Standart/Makul Gider:</span> <span>{{ sonuclar.toplamNebenkosten.toFixed(2) }} €</span></li>
                    <li class="flex justify-between font-bold text-lg pt-1 border-t mt-1">
                        <span>Fark (Cepten Ödenecek):</span> 
                        <span :class="{'text-red-600': sonuclar.nebenkostenFarki > 0, 'text-green-600': sonuclar.nebenkostenFarki <= 0}">{{ sonuclar.nebenkostenFarki.toFixed(2) }} €</span>
                    </li>
                </ul>
            </div>
            <div v-if="sonuclar.landlordHeizung > 0" class="p-3 rounded-lg border" :class="{'bg-red-50 border-red-200': sonuclar.heizungFarki > 0, 'bg-green-50 border-green-200': sonuclar.heizungFarki <= 0}">
                <h4 class="font-semibold text-gray-800">Heizung Karşılaştırması</h4>
                 <ul class="text-sm space-y-1 mt-2">
                    <li class="flex justify-between"><span>Ev Sahibi Talebi:</span> <strong>{{ sonuclar.landlordHeizung.toFixed(2) }} €</strong></li>
                    <li class="flex justify-between"><span>Standart/Makul Gider:</span> <span>{{ sonuclar.toplamHeizung.toFixed(2) }} €</span></li>
                    <li class="flex justify-between font-bold text-lg pt-1 border-t mt-1">
                        <span>Fark (Cepten Ödenecek):</span> 
                         <span :class="{'text-red-600': sonuclar.heizungFarki > 0, 'text-green-600': sonuclar.heizungFarki <= 0}">{{ sonuclar.heizungFarki.toFixed(2) }} €</span>
                    </li>
                </ul>
            </div>
          </div>
          <p v-else class="mt-4 text-sm text-amber-800 bg-amber-100 p-3 rounded-md">Bu analizi görmek için "Ev Sahibi Nebenkosten" veya "Ev Sahibi Heizung" alanlarını doldurun.</p>
        </div>
      </div>

      <!-- Senaryo 3: Cepten Ödenecek Toplam Tutar -->
      <h2 id="accordion-collapse-heading-3">
        <button type="button" class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-gray-200 focus:ring-4 focus:ring-gray-200 hover:bg-gray-100 gap-3" @click="toggleAccordion(3)" :aria-expanded="openAccordion === 3" aria-controls="accordion-collapse-body-3">
          <span>Senaryo 3: Nihai Maliyet Analizi ve Cepten Ödenecekler</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/></svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-3" v-show="openAccordion === 3" aria-labelledby="accordion-collapse-heading-3">
        <div class="p-5 border border-t-0 border-gray-200">
          <p class="text-sm">Bu bölüm, Kaltmiete limitinin aşılması ve ev sahibinin standart dışı talepleri nedeniyle cebinizden çıkacak toplam aylık tutarı gösterir.</p>
          <div v-if="sonuclar.kaltmiete && sonuclar.izinVerilenKira">
            
            <div v-if="toplamCeptenOdenecek > 0" class="mt-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700">
              <h4 class="font-bold">Sonuç: Cepten Ödeme Gerekiyor</h4>
              <p>Aşağıdaki tablo, sizin tarafınızdan karşılanması gereken masrafları kalem kalem göstermektedir.</p>
              
              <div class="overflow-x-auto relative mt-3">
                  <table class="w-full text-sm text-left text-gray-500">
                      <thead class="text-xs text-gray-700 uppercase bg-red-50">
                          <tr>
                              <th scope="col" class="py-3 px-6">Masraf Kalemi</th>
                              <th scope="col" class="py-3 px-6 text-right">Talep Edilen</th>
                              <th scope="col" class="py-3 px-6 text-right">JC Ödemesi</th>
                              <th scope="col" class="py-3 px-6 text-right font-bold">Cepten Ödenecek</th>
                          </tr>
                      </thead>
                      <tbody>
                          <tr class="bg-white border-b">
                              <th scope="row" class="py-4 px-6 font-medium text-gray-900 whitespace-nowrap">Kaltmiete</th>
                              <td class="py-4 px-6 text-right">{{ sonuclar.kaltmiete.toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right">{{ (sonuclar.izinVerilenKira - sonuclar.toplamNebenkosten).toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right font-bold">{{ kaltmieteFarki.toFixed(2) }} €</td>
                          </tr>
                          <tr v-if="sonuclar.nebenkostenFarki > 0" class="bg-white border-b">
                              <th scope="row" class="py-4 px-6 font-medium text-gray-900 whitespace-nowrap">Nebenkosten</th>
                              <td class="py-4 px-6 text-right">{{ sonuclar.landlordNebenkosten.toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right">{{ sonuclar.toplamNebenkosten.toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right font-bold">{{ sonuclar.nebenkostenFarki.toFixed(2) }} €</td>
                          </tr>
                           <tr v-if="sonuclar.heizungFarki > 0" class="bg-white border-b">
                              <th scope="row" class="py-4 px-6 font-medium text-gray-900 whitespace-nowrap">Heizung</th>
                              <td class="py-4 px-6 text-right">{{ sonuclar.landlordHeizung.toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right">{{ sonuclar.toplamHeizung.toFixed(2) }} €</td>
                              <td class="py-4 px-6 text-right font-bold">{{ sonuclar.heizungFarki.toFixed(2) }} €</td>
                          </tr>
                          <tr class="font-bold bg-red-50 text-red-800">
                              <th scope="row" colspan="3" class="py-4 px-6 text-left">Toplam Aylık Ek Masraf</th>
                              <td class="py-4 px-6 text-right text-lg">{{ toplamCeptenOdenecek.toFixed(2) }} €</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
              <p class="text-xs text-gray-600 mt-3 p-2 bg-red-50 rounded"><b>Hesaplama Açıklaması:</b> Jobcenter, toplam <b>{{ sonuclar.izinVerilenKira.toFixed(2) }} €</b> Bruttokaltmiete limitinizden önce <b>{{ sonuclar.toplamNebenkosten.toFixed(2) }} €</b> tutarındaki standart Nebenkosten'i düşer. Bu, Kaltmiete için size <b>{{ (sonuclar.izinVerilenKira - sonuclar.toplamNebenkosten).toFixed(2) }} €</b> bütçe bırakır. Evinizin Kaltmiete'si (<b>{{ sonuclar.kaltmiete.toFixed(2) }} €</b>) bu bütçeyi aştığı için aradaki <b>{{ kaltmieteFarki.toFixed(2) }} €</b> fark sizin tarafınızdan karşılanmalıdır.</p>
            </div>
            <div v-else class="mt-4 p-4 bg-teal-100 border-l-4 border-teal-500 text-teal-800">
              <h4 class="font-bold">Sonuç: Tüm Masraflar Karşılanıyor</h4>
              <p>Tebrikler! Evinizin Kaltmiete'si Jobcenter'ın ayırdığı bütçe dahilinde ve ev sahibinin talepleri standartları aşmıyor.</p>
            </div>

          </div>
          <p v-else class="mt-4 text-sm text-amber-800 bg-amber-100 p-3 rounded-md">Bu karşılaştırmayı görmek için Jobcenter'ın verdiği kira limiti ve diğer temel bilgiler girilmelidir.</p>
        </div>
      </div>

    </div>

    <div class="mt-6 flex gap-4">
      <button @click="$emit('reset')" class="flex-1 inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">Yeni Hesaplama</button>
      <button @click="$emit('save')" class="flex-1 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Bu Hesaplamayı Kaydet</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, defineProps, defineEmits } from 'vue';

const props = defineProps({ sonuclar: Object });
defineEmits(['reset', 'save']);

const openAccordion = ref(1);
const toggleAccordion = (id) => { openAccordion.value = openAccordion.value === id ? null : id; };

// --- Computed Properties for Clarity ---

// Calculates the out-of-pocket amount for Kaltmiete
const kaltmieteFarki = computed(() => {
    if (!props.sonuclar?.izinVerilenKira) return 0;
    const kaltmieteBudget = props.sonuclar.izinVerilenKira - props.sonuclar.toplamNebenkosten;
    const fark = props.sonuclar.kaltmiete - kaltmieteBudget;
    return Math.max(0, fark);
});

// Calculates the total out-of-pocket expense for the user
const toplamCeptenOdenecek = computed(() => {
    if (!props.sonuclar) return 0;
    return kaltmieteFarki.value + 
           Math.max(0, props.sonuclar.nebenkostenFarki || 0) + 
           Math.max(0, props.sonuclar.heizungFarki || 0);
});

// Automatically open the most relevant accordion section when results change
watch(() => props.sonuclar, (newSonuclar) => {
    if (!newSonuclar) {
        openAccordion.value = 1;
        return;
    }
    
    if (newSonuclar.costsEstimated) {
        openAccordion.value = 2;
        return;
    }

    if (toplamCeptenOdenecek.value > 0) {
        openAccordion.value = 3; 
    } 
    else if (newSonuclar.landlordNebenkosten > 0 || newSonuclar.landlordHeizung > 0) {
        openAccordion.value = 2; 
    } 
    else {
        openAccordion.value = 1; 
    }
}, { immediate: true });

</script>
