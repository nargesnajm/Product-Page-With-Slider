<template>
  <main class="bg-fancy min-h-screen pb-24">
    <!-- Header -->
    <section class="relative overflow-hidden py-14 md:py-18">
      <div class="absolute inset-0 bg-radial-dots bg-dots opacity-20"></div>
      <div class="container mx-auto px-4">
        <div class="mx-auto max-w-5xl text-center">
          <h1 class="text-3xl md:text-5xl font-extrabold leading-tight">
            <span class="bg-hero-gradient bg-clip-text text-transparent">محصولات منتخب</span>
          </h1>
          <h2 class="mt-4 text-slate-300 text-2xl font-bold">
            محصولات الکترونیکی
          </h2>
        </div>

        <!-- Tabs -->
        <div class="mx-auto mt-8 max-w-3xl">
          <ProductTabs v-model="selected" :options="tabs" />
        </div>
      </div>
    </section>

    <!-- Slider -->
    <section class="container mx-auto px-4">
      <div class="glass shadow-glow rounded-3xl p-4 md:p-6">
        <header class="flex items-center justify-between mb-4">
          <h2 class="text-xl md:text-2xl font-bold">
            {{ currentLabel }}
          </h2>
          <span class="text-xs md:text-sm text-slate-400">
            محصولات این دسته بندی
          </span>
        </header>

        <ProductSlider
          :products="currentProducts"
          :aria-label="`اسلایدر ${currentLabel}`"
        />
      </div>
    </section>
  </main>
</template>

<script>
import ProductTabs from './components/ProductTabs.vue'
import ProductSlider from './components/ProductSlider.vue'
import data from './data/products.js'

export default {
  name: 'App',
  components: { ProductTabs, ProductSlider },
  data() {
    return {
      selected: 'laptops',
      tabs: [
        { key: 'laptops',   label: 'لپ‌تاپ‌ها' },
        { key: 'mobiles',   label: 'موبایل‌ها' },
        { key: 'headphones',label: 'هدفون‌ها' },
      ],
      data
    }
  },
  computed: {
    currentProducts() {
      return this.data[this.selected] || []
    },
    currentLabel() {
      const found = this.tabs.find(t => t.key === this.selected)
      return found ? found.label : ''
    }
  }
}
</script>

<style scoped>
.container { max-width: 1100px; }
</style>
