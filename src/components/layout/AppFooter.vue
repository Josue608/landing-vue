<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <span class="footer__logo-icon">◈</span>
        <span class="footer__logo-text">Nexora</span>
      </div>
      <p class="footer__copy">© 2025 Nexora. Todos los derechos reservados.</p>
      <div class="footer__links">
        <a href="#hero">Inicio</a>
        <a href="#features">Características</a>
        <a href="#contact">Contacto</a>
      </div>
    </div>
  </footer>
</template>

<script>
export default { name: 'AppFooter' };
</script>

<style scoped>
.footer { border-top: 1px solid rgba(255,255,255,.07); padding: 40px 0; }
.footer__inner { max-width: 1100px; margin: 0 auto; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
.footer__brand { display: flex; align-items: center; gap: 8px; }
.footer__logo-icon { font-size: 1.2rem; color: var(--color-accent); }
.footer__logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.1rem; color: #fff; }
.footer__copy { font-family: 'DM Sans', sans-serif; font-size: .85rem; color: rgba(255,255,255,.4); margin: 0; }
.footer__links { display: flex; gap: 24px; }
.footer__links a { font-family: 'DM Sans', sans-serif; font-size: .85rem; color: rgba(255,255,255,.45); text-decoration: none; transition: color .2s; }
.footer__links a:hover { color: rgba(255,255,255,.85); }
</style>
