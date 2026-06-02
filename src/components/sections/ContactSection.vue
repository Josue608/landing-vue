<template>
  <section class="contact" id="contact">
    <div class="contact__inner">
      <div class="contact__header">
        <span class="contact__tag">Contacto</span>
        <h2 class="contact__title">Hablemos de tu proyecto</h2>
        <p class="contact__subtitle">Completa el formulario y un especialista se pondrá en contacto contigo en menos de 24 horas.</p>
      </div>
      <div class="contact__card">
        <!-- Estado éxito -->
        <div v-if="submitted" class="contact-success">
          <span class="contact-success__icon">✓</span>
          <h3>¡Mensaje enviado!</h3>
          <p>Nos pondremos en contacto contigo pronto.</p>
          <AppButton variant="outline" @click="resetForm">Enviar otro mensaje</AppButton>
        </div>
        <!-- Formulario -->
        <form v-else class="contact-form" @submit.prevent="handleSubmit" novalidate>
          <div class="contact-form__row">
            <InputField label="Nombre"             name="name"    v-model="fields.name"    placeholder="Tu nombre completo"          :error="errors.name"    :required="true" />
            <InputField label="Correo electrónico" type="email"   name="email"   v-model="fields.email"   placeholder="tu@email.com"                :error="errors.email"   :required="true" />
          </div>
          <InputField label="Asunto"  name="subject" v-model="fields.subject" placeholder="¿En qué podemos ayudarte?"            :error="errors.subject" :required="true" />
          <InputField label="Mensaje" type="textarea" name="message" v-model="fields.message" placeholder="Cuéntanos más sobre tu proyecto..." :error="errors.message" :required="true" :rows="5" />
          <AppButton type="submit" variant="primary" :fullWidth="true" :disabled="loading">
            {{ loading ? 'Enviando...' : 'Enviar mensaje →' }}
          </AppButton>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
import InputField from '../ui/InputField.vue';
import AppButton  from '../ui/AppButton.vue';
import { validateContactForm } from '../../utils/validators';

export default {
  name: 'ContactSection',
  components: { InputField, AppButton },
  data() { return { fields: { name:'', email:'', subject:'', message:'' }, errors: {}, submitted: false, loading: false }; },
  methods: {
    handleSubmit() {
      this.errors = validateContactForm(this.fields);
      if (Object.keys(this.errors).length > 0) return;
      this.loading = true;
      setTimeout(() => { this.loading = false; this.submitted = true; }, 1200);
    },
    resetForm() { this.submitted = false; this.fields = { name:'', email:'', subject:'', message:'' }; this.errors = {}; },
  },
};
</script>

<style scoped>
.contact { padding:100px 0; position:relative; }
.contact::before { content:''; position:absolute; top:0;left:0;right:0; height:1px; background:linear-gradient(90deg,transparent,rgba(99,102,241,.4),transparent); }
.contact__inner { max-width:700px; margin:0 auto; padding:0 28px; }
.contact__header { text-align:center; margin-bottom:48px; display:flex; flex-direction:column; align-items:center; gap:14px; }
.contact__tag { font-family:'DM Sans',sans-serif; font-size:.8rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--color-accent); background:rgba(99,102,241,.1); padding:6px 16px; border-radius:50px; border:1px solid rgba(99,102,241,.25); }
.contact__title { font-family:'Syne',sans-serif; font-weight:800; font-size:clamp(1.8rem,3.5vw,2.6rem); color:#fff; letter-spacing:-.02em; margin:0; }
.contact__subtitle { font-family:'DM Sans',sans-serif; font-size:1rem; color:rgba(255,255,255,.55); line-height:1.7; margin:0; max-width:440px; }
.contact__card { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); border-radius:20px; padding:40px; }
.contact-form { display:flex; flex-direction:column; gap:20px; }
.contact-form__row { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.contact-success { display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center; padding:40px 20px; }
.contact-success__icon { width:64px; height:64px; border-radius:50%; background:rgba(16,185,129,.15); border:2px solid rgba(16,185,129,.4); display:flex; align-items:center; justify-content:center; font-size:1.8rem; color:#10b981; margin-bottom:8px; }
.contact-success h3 { font-family:'Syne',sans-serif; font-weight:800; font-size:1.5rem; color:#fff; margin:0; }
.contact-success p { font-family:'DM Sans',sans-serif; color:rgba(255,255,255,.6); margin:0 0 8px; }
@media (max-width:600px) { .contact-form__row{grid-template-columns:1fr;} .contact__card{padding:24px 20px;} }
</style>
