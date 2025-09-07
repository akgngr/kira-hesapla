<template>
  <div class="p-4 bg-white border border-gray-200 rounded-lg mt-8">
    <h3 class="text-2xl font-bold mb-4">Kaydedilen Hesaplamalar</h3>
    <div v-if="kayitlar.length === 0" class="text-center py-10 px-4 border-2 border-dashed border-gray-300 rounded-lg">
      <p class="text-gray-500">Henüz kaydedilmiş bir hesaplama bulunmuyor.</p>
      <p class="text-sm text-gray-400 mt-2">Bir hesaplama yaptıktan sonra "Kaydet" butonuna tıklayarak buraya ekleyebilirsiniz.</p>
    </div>
    <ul v-else class="space-y-4">
      <li v-for="kayit in kayitlar" :key="kayit.id" class="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
        <div class="flex justify-between items-start">
          <div>
            <h4 class="font-semibold text-lg text-indigo-700">{{ kayit.evAdi || 'İsimsiz Kayıt' }}</h4>
            <p class="text-sm text-gray-600">{{ kayit.adres }}</p>
            <p class="text-xs text-gray-400 mt-1">Kaydedilme: {{ new Date(kayit.kayitTarihi).toLocaleString() }}</p>
          </div>
          <div class="flex items-center gap-2">
             <button @click="$emit('view', kayit)" class="text-sm py-1 px-3 rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200">Detaylar</button>
             <button @click="deleteRecord(kayit.id)" class="text-sm py-1 px-3 rounded-md bg-red-100 text-red-700 hover:bg-red-200">Sil</button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted, defineEmits } from 'vue';

const emit = defineEmits(['view', 'records-updated']);

const kayitlar = ref([]);

function loadRecords() {
  kayitlar.value = JSON.parse(localStorage.getItem('savedCalculations') || '[]');
}

function deleteRecord(id) {
  let records = JSON.parse(localStorage.getItem('savedCalculations') || '[]');
  records = records.filter(record => record.id !== id);
  localStorage.setItem('savedCalculations', JSON.stringify(records));
  loadRecords(); 
  emit('records-updated');
}

onMounted(loadRecords);

// Expose the ability to reload records from the parent
defineExpose({ loadRecords });
</script>
