<template>
  <section class="features" id="features">
    <div class="features__inner">
      <div class="features__header">
        <span class="features__tag">Características</span>
        <h2 class="features__title">Todo lo que necesitas, en un solo lugar</h2>
        <p class="features__subtitle">Diseñado para equipos modernos que buscan velocidad, seguridad y escalabilidad.</p>
      </div>
      <div class="features__grid">
        <div v-for="(f, i) in features" :key="i" class="feature-card">
          <span class="feature-card__icon">{{ f.icon }}</span>
          <h3 class="feature-card__title">{{ f.title }}</h3>
          <p class="feature-card__desc">{{ f.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FeaturesSection',
  data() {
    return {
      features: [
        { icon: '⚡', title: 'Velocidad extrema',           description: 'Infraestructura optimizada para que tus proyectos respondan en milisegundos, sin importar la carga.' },
        { icon: '🔒', title: 'Seguridad empresarial',        description: 'Cifrado de extremo a extremo, autenticación multifactor y auditorías automáticas 24/7.' },
        { icon: '🤝', title: 'Colaboración en tiempo real',  description: 'Todo tu equipo trabaja sincronizado: edición simultánea, comentarios y notificaciones instantáneas.' },
        { icon: '📊', title: 'Analítica avanzada',           description: 'Dashboards personalizables con insights accionables basados en datos reales de tu negocio.' },
        { icon: '🔗', title: 'Integraciones sin límites',    description: 'Conecta con más de 200 herramientas populares como Slack, GitHub, Notion y muchas más.' },
        { icon: '🌐', title: 'Alcance global',               description: 'Servidores distribuidos en 5 continentes para brindar la mejor experiencia dondequiera que estés.' },
      ],
    };
  },
};
</script>

<style scoped>
.features { padding: 100px 0; position: relative; }
.features::before { content:''; position:absolute; top:0;left:0;right:0; height:1px; background:linear-gradient(90deg,transparent,rgba(99,102,241,.4),transparent); }
.features__inner { max-width: 1100px; margin: 0 auto; padding: 0 28px; }
.features__header { text-align:center; margin-bottom:64px; display:flex; flex-direction:column; align-items:center; gap:16px; }
.features__tag { font-family:'DM Sans',sans-serif; font-size:.8rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--color-accent); background:rgba(99,102,241,.1); padding:6px 16px; border-radius:50px; border:1px solid rgba(99,102,241,.25); }
.features__title { font-family:'Syne',sans-serif; font-weight:800; font-size:clamp(1.8rem,3.5vw,2.8rem); color:#fff; letter-spacing:-.02em; margin:0; max-width:560px; }
.features__subtitle { font-family:'DM Sans',sans-serif; font-size:1.05rem; color:rgba(255,255,255,.55); max-width:480px; line-height:1.7; margin:0; }
.features__grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:24px; }
.feature-card { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); border-radius:16px; padding:32px 28px; transition:transform .25s,border-color .25s,box-shadow .25s; }
.feature-card:hover { transform:translateY(-6px); border-color:rgba(99,102,241,.3); box-shadow:0 16px 40px rgba(0,0,0,.3); }
.feature-card__icon { font-size:2rem; margin-bottom:16px; display:block; }
.feature-card__title { font-family:'Syne',sans-serif; font-weight:700; font-size:1.1rem; color:#fff; margin:0 0 10px; }
.feature-card__desc { font-family:'DM Sans',sans-serif; font-size:.95rem; color:rgba(255,255,255,.55); line-height:1.6; margin:0; }
</style>
