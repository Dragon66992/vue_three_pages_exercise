<script setup>
</script>

<template>
  <header class="top">
    <div class="wrap bar">
      <RouterLink to="/" class="brand">M</RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/coffees">Coffees</RouterLink>
        <RouterLink to="/visit">Visit</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView />
  </main>

  <footer class="foot">
    <div class="wrap">M Coffee Roasters. Roasted fresh in Phnom Penh, Tuesday to Sunday.</div>
  </footer>
</template>

<style scoped>
.top { border-bottom: 1px solid var(--line); }
.bar { display: flex; justify-content: space-between; align-items: center; height: 4.5rem; }
.brand {
  font-family: var(--display);
  font-weight: 800;
  font-size: 1.6rem;
  text-decoration: none;
  letter-spacing: -0.03em;
}
nav { display: flex; gap: 1.75rem; }
nav a { text-decoration: none; font-weight: 500; padding: 0.25rem 0; border-bottom: 2px solid transparent; }
nav a:hover { border-color: var(--line); }
nav a.router-link-exact-active { border-color: var(--saffron); }
.foot { border-top: 1px solid var(--line); padding: 2rem 0; color: var(--ink-soft); font-size: 0.95rem; margin-top: 5rem; }
</style>
