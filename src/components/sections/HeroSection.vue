<template>
  <section class="hero" id="hero">
    <div class="hero__glow hero__glow--1"></div>
    <div class="hero__glow hero__glow--2"></div>
    <div class="hero__inner">
      <div class="hero__badge"><span class="hero__badge-dot"></span>Nuevo · Plataforma 2025</div>
      <h1 class="hero__title">Construye el futuro<br /><span class="hero__title-accent">sin límites</span></h1>
      <p class="hero__subtitle">Nexora es la plataforma todo-en-uno que potencia tu equipo con herramientas inteligentes, colaboración en tiempo real y análisis avanzado.</p>
      <div class="hero__actions">
        <AppButton variant="primary" @click="scrollTo('contact')">Comenzar gratis →</AppButton>
        <AppButton variant="outline" @click="scrollTo('features')">Ver características</AppButton>
      </div>
      <div class="hero__stats">
        <div class="hero__stat"><span class="hero__stat-value">10K+</span><span class="hero__stat-label">Usuarios activos</span></div>
        <div class="hero__stat-divider"></div>
        <div class="hero__stat"><span class="hero__stat-value">99.9%</span><span class="hero__stat-label">Uptime garantizado</span></div>
        <div class="hero__stat-divider"></div>
        <div class="hero__stat"><span class="hero__stat-value">4.9★</span><span class="hero__stat-label">Valoración media</span></div>
      </div>
    </div>
  </section>
</template>

<script>
import AppButton from '../ui/AppButton.vue';
export default {
  name: 'HeroSection', components: { AppButton },
  methods: { scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); } },
};
</script>

<style scoped>
.hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; padding-top: 90px; }
.hero__glow { position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none; }
.hero__glow--1 { width: 600px; height: 600px; background: radial-gradient(circle, rgba(99,102,241,.25) 0%, transparent 70%); top: -150px; right: -200px; animation: floatGlow 8s ease-in-out infinite; }
.hero__glow--2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(16,185,129,.15) 0%, transparent 70%); bottom: 0; left: -100px; animation: floatGlow 10s ease-in-out infinite reverse; }
@keyframes floatGlow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-30px)} }
.hero__inner { max-width: 1100px; margin: 0 auto; padding: 80px 28px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 28px; position: relative; z-index: 1; }
.hero__badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.3); color: rgba(255,255,255,.8); font-family: 'DM Sans', sans-serif; font-size: .85rem; font-weight: 500; padding: 8px 18px; border-radius: 50px; animation: fadeUp .6s ease both; }
.hero__badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 8px var(--color-accent); animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
.hero__title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(2.8rem,6vw,5rem); line-height: 1.1; color: #fff; letter-spacing: -.03em; margin: 0; animation: fadeUp .6s .1s ease both; }
.hero__title-accent { background: linear-gradient(135deg, var(--color-accent), #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.hero__subtitle { font-family: 'DM Sans', sans-serif; font-size: 1.15rem; color: rgba(255,255,255,.6); line-height: 1.7; max-width: 560px; margin: 0; animation: fadeUp .6s .2s ease both; }
.hero__actions { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; animation: fadeUp .6s .3s ease both; }
.hero__stats { display: flex; align-items: center; gap: 32px; margin-top: 16px; animation: fadeUp .6s .4s ease both; flex-wrap: wrap; justify-content: center; }
.hero__stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.hero__stat-value { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.6rem; color: #fff; letter-spacing: -.02em; }
.hero__stat-label { font-family: 'DM Sans', sans-serif; font-size: .8rem; color: rgba(255,255,255,.45); text-transform: uppercase; letter-spacing: .08em; }
.hero__stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,.12); }
@keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
@media (max-width:600px) { .hero__stat-divider { display:none; } }
</style>
