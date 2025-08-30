<template>
  <article class="card group">
    <img
      :src="product.image"
      :alt="product.name"
      class="card-img group-hover:scale-[1.03] transition-transform duration-300"
    />
    <div class="card-body">
      <h3 class="text-base md:text-lg font-semibold line-clamp-1">
        {{ product.name }}
      </h3>
      <div class="mt-3 flex items-center justify-between">
        <span class="inline-flex items-center rounded-xl px-3 py-1 text-sm glass shadow-glow">
          {{ formatPrice(product.price) }}
        </span>
        <button
          class="rounded-xl px-3 py-1 text-sm bg-hero-gradient bg-clip-text text-transparent hover:opacity-90 transition"
        >
          مشاهده
        </button>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: 'ProductCard',
  props: { product: { type: Object, required: true } },
  methods: {
    formatPrice(v) {
      try {
        return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(v)
      } catch {
        return `€${v}`
      }
    }
  }
}
</script>
