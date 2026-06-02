<template>
  <button :type="type" :class="['btn', `btn--${variant}`, { 'btn--full': fullWidth, 'btn--disabled': disabled }]" :disabled="disabled" @click="$emit('click')">
    <slot />
  </button>
</template>

<script>
export default {
  name: 'AppButton',
  props: {
    type: { type: String, default: 'button' }, variant: { type: String, default: 'primary' },
    fullWidth: { type: Boolean, default: false }, disabled: { type: Boolean, default: false },
  },
  emits: ['click'],
};
</script>

<style scoped>
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 14px 32px; border-radius: 50px; font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1rem; cursor: pointer; border: none; transition: transform .15s, box-shadow .15s, background .2s; letter-spacing: .02em; }
.btn--primary { background: var(--color-accent); color: #fff; box-shadow: 0 4px 20px var(--color-accent-glow); }
.btn--primary:hover:not(.btn--disabled) { transform: translateY(-2px); box-shadow: 0 8px 28px var(--color-accent-glow); }
.btn--outline { background: transparent; color: var(--color-accent); border: 2px solid var(--color-accent); }
.btn--outline:hover:not(.btn--disabled) { background: var(--color-accent); color: #fff; transform: translateY(-2px); }
.btn--full { width: 100%; }
.btn--disabled { opacity: .5; cursor: not-allowed; }
</style>
