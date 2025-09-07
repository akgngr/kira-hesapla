<template>
  <!--
    Bu dosya, uygulamanızın ana şablonudur (layout).
    Tüm sayfalar bu şablonun içinde, <NuxtPage /> bileşeninin olduğu yerde render edilir.
    Örneğin, tüm sayfalarınızda ortak bir başlık (header) veya alt bilgi (footer) olmasını isterseniz,
    bu dosyanın içine ekleyebilirsiniz.
  -->
  <div>
    <!-- pages klasöründeki mevcut sayfayı buraya render eder -->
    <NuxtPage />
  </div>
</template>

<script setup>
// Bu alana tüm uygulama genelinde çalışacak JavaScript kodu ekleyebilirsiniz.
</script>
