<script setup>
import { ref, computed } from 'vue'

const coffees = [
  { name: 'Sen Monorom Washed', origin: 'Mondulkiri', roast: 'Light', notes: 'Jasmine, peach, black tea', price: 14 },
  { name: 'Virachey Honey', origin: 'Ratanakiri', roast: 'Medium', notes: 'Cocoa, plum, brown sugar', price: 13 },
  { name: 'Kampot Natural', origin: 'Kampot', roast: 'Medium', notes: 'Hazelnut, dried mango', price: 12 },
  { name: 'Riverside Blend', origin: 'Three provinces', roast: 'Dark', notes: 'Dark chocolate, toasted coconut', price: 11 },
  { name: 'Bokor Peaberry', origin: 'Kampot', roast: 'Light', notes: 'Lemon zest, honey', price: 15 },
]

const roasts = ['All', 'Light', 'Medium', 'Dark']
const selected = ref('All')

const shown = computed(() =>
  selected.value === 'All' ? coffees : coffees.filter((c) => c.roast === selected.value)
)
</script>

<template>
  <section class="wrap page">
    <h1>Coffees</h1>
    <p class="intro">Every bag is 250 g and roasted to order. Prices in US dollars.</p>

    <div class="filters" role="group" aria-label="Filter by roast">
      <button
        v-for="r in roasts"
        :key="r"
        :class="{ on: selected === r }"
        :aria-pressed="selected === r"
        @click="selected = r"
      >
        {{ r }}
      </button>
    </div>

    <ul class="list">
      <li v-for="c in shown" :key="c.name">
        <div>
          <h3>{{ c.name }}</h3>
          <p>{{ c.notes }}</p>
          <small>{{ c.origin }}, {{ c.roast.toLowerCase() }} roast</small>
        </div>
        <span class="price">${{ c.price }}</span>
      </li>
    </ul>
    <p v-if="!shown.length">No coffees match this roast right now.</p>
  </section>
</template>

<style scoped>
.page { padding-top: 4rem; }
.intro { margin-top: 1rem; color: var(--ink-soft); }
.filters { margin: 2.5rem 0 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap; }
.filters button {
  font: inherit; font-weight: 500; cursor: pointer;
  padding: 0.5rem 1.1rem; border-radius: 999px;
  border: 1.5px solid var(--ink); background: transparent; color: var(--ink);
}
.filters button.on { background: var(--saffron); border-color: var(--saffron); }
.list { list-style: none; padding: 0; }
.list li {
  display: flex; justify-content: space-between; gap: 1.5rem; align-items: baseline;
  padding: 1.5rem 0; border-bottom: 1px solid var(--line);
}
.list p { color: var(--ink-soft); }
.list small { color: var(--ink-soft); }
.price { font-family: var(--display); font-weight: 800; font-size: 1.6rem; }
</style>
