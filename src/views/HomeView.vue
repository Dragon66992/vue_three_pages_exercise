<script setup>
const origins = [
  { place: 'Mondulkiri', note: 'Cool highlands. Tea-like and floral.' },
  { place: 'Ratanakiri', note: 'Red volcanic soil. Stone fruit and cocoa.' },
  { place: 'Kampot', note: 'Near the pepper farms. Round and nutty.' },
]
</script>

<template>
  <section class="hero wrap">
    <h1>Grown in Cambodia.<br />Roasted on Street 178.</h1>
    <p class="lede">
      We buy from small farms in three provinces, roast in small batches every
      morning, and sell the beans within a week of roasting.
    </p>
    <div class="actions">
      <RouterLink to="/coffees" class="btn">Browse coffees</RouterLink>
      <RouterLink to="/visit" class="link">Find the roastery</RouterLink>
    </div>
  </section>

  <section class="wrap origins">
    <h2>Where the beans come from</h2>
    <ul>
      <li v-for="o in origins" :key="o.place">
        <h3>{{ o.place }}</h3>
        <p>{{ o.note }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hero { padding-top: 5rem; padding-bottom: 4rem; }
.lede { margin-top: 2rem; font-size: 1.25rem; color: var(--ink-soft); }
.actions { margin-top: 2.5rem; display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap; }
.link { font-weight: 600; text-underline-offset: 4px; }
.origins { border-top: 1px solid var(--line); padding-top: 3rem; }
.origins ul { list-style: none; padding: 0; display: grid; gap: 2.5rem; margin-top: 2rem; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.origins li { border-left: 4px solid var(--saffron); padding-left: 1.25rem; }
.origins p { color: var(--ink-soft); margin-top: 0.4rem; }
</style>
