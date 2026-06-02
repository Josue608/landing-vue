<template>
  <header :class="['navbar', { 'navbar--scrolled': scrolled }]">
    <div class="navbar__inner">
      <div class="navbar__logo" @click="scrollTo('hero')">
        <span class="navbar__logo-icon">◈</span>
        <span class="navbar__logo-text">Nexora</span>
      </div>
      <nav :class="['navbar__links', { 'navbar__links--open': menuOpen }]">
        <button @click="scrollTo('features')">Características</button>
        <button @click="scrollTo('contact')">Contacto</button>
        <AppButton variant="primary" @click="scrollTo('contact')">Empezar</AppButton>
      </nav>
      <button class="navbar__hamburger" @click="menuOpen = !menuOpen" aria-label="menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script>
import AppButton from '../ui/AppButton.vue';
export default {
  name: 'AppNavbar', components: { AppButton },
  data() { return { scrolled: false, menuOpen: false }; },
  mounted()       { window.addEventListener('scroll', this.onScroll); },
  beforeUnmount() { window.removeEventListener('scroll', this.onScroll); },
  methods: {
    onScroll() { this.scrolled = window.scrollY > 40; },
    scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); this.menuOpen = false; },
  },
};
</script>

<style scoped>
.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 20px 0; transition: background .3s, box-shadow .3s, padding .3s; }
.navbar--scrolled { background: rgba(10,10,15,.92); backdrop-filter: blur(16px); box-shadow: 0 1px 0 rgba(255,255,255,.06); padding: 12px 0; }
.navbar__inner { max-width: 1100px; margin: 0 auto; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; }
.navbar__logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.navbar__logo-icon { font-size: 1.5rem; color: var(--color-accent); }
.navbar__logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.4rem; color: #fff; letter-spacing: -.02em; }
.navbar__links { display: flex; align-items: center; gap: 36px; }
.navbar__links button:not(.btn) { background: none; border: none; color: rgba(255,255,255,.7); font-family: 'DM Sans', sans-serif; font-size: .95rem; font-weight: 500; cursor: pointer; transition: color .2s; padding: 0; }
.navbar__links button:not(.btn):hover { color: #fff; }
.navbar__hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.navbar__hamburger span { display: block; width: 24px; height: 2px; background: #fff; border-radius: 2px; }
@media (max-width: 768px) {
  .navbar__hamburger { display: flex; }
  .navbar__links { display: none; position: absolute; top: 100%; left: 0; right: 0; background: rgba(10,10,15,.97); flex-direction: column; padding: 24px 28px; gap: 20px; border-top: 1px solid rgba(255,255,255,.08); }
  .navbar__links--open { display: flex; }
}
</style>
