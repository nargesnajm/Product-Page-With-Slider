<template>
    <div class="relative" ref="wrap">

      <button
        class="ctrl-btn right-auto left-2 md:left-4"
        :disabled="currentIndex === maxIndex"
        @click="goNext"
        aria-label="بعدی"
      >
        <svg viewBox="0 0 24 24" class="w-6 h-6"><path fill="currentColor" 
        d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
  
      <button
        class="ctrl-btn right-2 md:right-4"
        :disabled="currentIndex === 0"
        @click="goPrev"
        aria-label="قبلی"
      >
        <svg viewBox="0 0 24 24" class="w-6 h-6 transform rotate-180">
            <path 
            fill="currentColor" 
            d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
  
      <!-- Slider viewport -->
      <div
        class="overflow-hidden select-none "
        ref="viewport"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @pointerleave="onPointerUp"
        tabindex="0"
        role="region"
        :aria-label="ariaLabel"
      >
        <!-- Track -->
        <div
          class="flex items-stretch "
          :class="isDragging ? 'transition-none' : 'transition-transform duration-300 ease-out'"
          :style="{ transform: `translateX(${translateX}px)`, gap: gap + 'px' }"
          ref="track"
        >
          <div
            v-for="p in products"
            :key="p.id"
            class="shrink-0"
            :style="{ width: slideWidth + 'px' }"
          >
            <ProductCard :product="p" />
          </div>
        </div>
      </div>
  
      <!-- Dots -->
      <div class="mt-4 flex justify-center gap-1.5">
        <button
          v-for="i in (maxIndex + 1)"
          :key="i"
          class="size-2 rounded-full"
          :class="i-1 === currentIndex ? 'bg-white' : 'bg-white/30'"
          @click="currentIndex = i - 1"
          :aria-label="`رفتن به اسلاید ${i}`"
        ></button>
      </div>
    </div>
  </template>
  
  <script>
  import ProductCard from './ProductCard.vue'
  
  export default {
    name: 'ProductSlider',
    components: { ProductCard },
    props: {
      products: { type: Array, required: true },
      ariaLabel: { type: String, default: 'اسلایدر محصولات' }
    },
    data() {
      return {
        currentIndex: 0,
        wrapWidth: 0,
        slideWidth: 320,
        visibleCount: 3,
        gap: 24,
        isDragging: false,
        startX: 0,
        dragOffset: 0,
        startIndex: 0
      }
    },
    computed: {
      maxIndex() {
        return Math.max(0, (this.products?.length || 0) - this.visibleCount)
      },
      translateX() {
        // ✅ reversed direction for RTL
        return this.currentIndex * (this.slideWidth + this.gap) + this.dragOffset
      }
    },
    watch: {
      products() {
        this.currentIndex = 0
        this.$nextTick(this.measure)
      }
    },
    mounted() {
      this.measure()
      window.addEventListener('resize', this.measure, { passive: true })
    },
    beforeUnmount() {
      window.removeEventListener('resize', this.measure)
    },
    methods: {
      measure() {
        const wrap = this.$refs.viewport
        if (!wrap) return
        this.wrapWidth = wrap.getBoundingClientRect().width
        const w = this.wrapWidth
        this.visibleCount = 3
        const totalGaps = this.gap * (this.visibleCount - 1)
        this.slideWidth = Math.floor((this.wrapWidth - totalGaps) / this.visibleCount)
        if (this.currentIndex > this.maxIndex) this.currentIndex = this.maxIndex
      },
      goNext() {
        // left arrow → visually right
        this.currentIndex = Math.min(this.maxIndex, this.currentIndex + 1)
      },
      goPrev() {
        // right arrow → visually left
        this.currentIndex = Math.max(0, this.currentIndex - 1)
      },
      onPointerDown(e) {
        this.isDragging = true
        this.startX = e.clientX
        this.startIndex = this.currentIndex
        this.dragOffset = 0
        e.currentTarget.setPointerCapture?.(e.pointerId)
      },
      onPointerMove(e) {
        if (!this.isDragging) return
        const dx = e.clientX - this.startX
        const atStart = this.currentIndex === this.maxIndex && dx > 0
        const atEnd = this.currentIndex === 0 && dx < 0
        this.dragOffset = (atStart || atEnd) ? dx * 0.35 : dx
      },
      onPointerUp(e) {
        if (!this.isDragging) return
        const dx = e.clientX - this.startX
        const threshold = Math.max(40, this.slideWidth * 0.2)
        if (Math.abs(dx) > threshold) {
          const steps = Math.max(1, Math.round(Math.abs(dx) / (this.slideWidth + this.gap)))
          if (dx < 0) {
            // swipe left → next button → visually left
            this.currentIndex = Math.max(0, this.startIndex - steps)
          } else {
            // swipe right → prev button → visually right
            this.currentIndex = Math.min(this.maxIndex, this.startIndex + steps)
          }
        }
        this.dragOffset = 0
        this.isDragging = false
      }
    }
  }
  </script>
  