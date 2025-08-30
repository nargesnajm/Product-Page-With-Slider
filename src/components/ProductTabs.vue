<template>
  <div class="relative w-full">
    <!-- Tabs rail -->
    <div class="glass rounded-2xl p-1 flex items-center justify-between gap-1">
      <button
        v-for="(t, i) in options"
        :key="t.key"
        class="tab-pill flex-1 text-center"
        :class="t.key === modelValue ? 'text-white' : 'text-slate-300'"
        @click="changeTab(i)"
        ref="tabRefs"
      >
        {{ t.label }}
      </button>
    </div>

    <!-- Animated indicator -->
    <div class="pointer-events-none mt-2 relative h-1">
      <div class="absolute inset-0 rounded-full bg-white/10"></div>
      <div
        class="absolute h-1 rounded-full bg-gradient-to-l from-pink-500 via-violet-500 to-sky-400 transition-all duration-300"
        :style="indicatorStyle"
      ></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductTabs',
  props: {
    options: { type: Array, required: true },
    modelValue: { type: String, required: true }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      widths: [],
      lefts: [],
      previousIndex: 0
    }
  },
  computed: {
    indicatorStyle() {
      // 🔄 reverse index so tabs start from the right
      const idxNormal = this.options.findIndex(o => o.key === this.modelValue)
      const idx = this.options.length - 1 - idxNormal

      const left = (this.lefts[idx]) + 1 ?? 0
      const width = (this.widths[idx]) + 8 ?? 0

      return { left: left + 'px', width: width + 'px' }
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
      this.$nextTick(() => {
        const nodes = this.$refs.tabRefs || []
        this.widths = Array.from(nodes).map(n => n.getBoundingClientRect().width)

        const lefts = []
        let acc = 0
        for (let w of this.widths) {
          lefts.push(acc)
          acc += w + 4 // gap=1 (4px)
        }
        this.lefts = lefts
      })
    },
    changeTab(newIndex) {
      this.previousIndex = this.options.findIndex(o => o.key === this.modelValue)
      this.$emit('update:modelValue', this.options[newIndex].key)
    }
  }
}
</script>
