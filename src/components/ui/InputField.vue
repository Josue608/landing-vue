<template>
  <div :class="['input-field', { 'input-field--error': error }]">
    <label v-if="label" :for="name" class="input-field__label">
      {{ label }} <span v-if="required" class="input-field__required">*</span>
    </label>
    <textarea
      v-if="type === 'textarea'"
      :id="name" :name="name" :value="modelValue" :placeholder="placeholder" :rows="rows || 4"
      class="input-field__control input-field__textarea"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <input
      v-else
      :id="name" :type="type" :name="name" :value="modelValue" :placeholder="placeholder"
      class="input-field__control"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="error" class="input-field__error-msg">{{ error }}</span>
  </div>
</template>

<script>
export default {
  name: 'InputField',
  props: {
    label: String, type: { type: String, default: 'text' }, name: String,
    modelValue: String, placeholder: String, error: String,
    required: { type: Boolean, default: false }, rows: Number,
  },
  emits: ['update:modelValue'],
};
</script>

<style scoped>
.input-field { display: flex; flex-direction: column; gap: 6px; width: 100%; }
.input-field__label { font-family: 'DM Sans', sans-serif; font-size: .85rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--color-label); }
.input-field__required { color: var(--color-accent); }
.input-field__control { background: var(--color-input-bg); border: 1.5px solid var(--color-input-border); border-radius: 10px; padding: 14px 16px; font-family: 'DM Sans', sans-serif; font-size: 1rem; color: var(--color-text); transition: border-color .2s, box-shadow .2s; outline: none; width: 100%; box-sizing: border-box; }
.input-field__control::placeholder { color: var(--color-placeholder); }
.input-field__control:focus { border-color: var(--color-accent); box-shadow: 0 0 0 3px var(--color-accent-glow); }
.input-field__textarea { resize: vertical; min-height: 110px; }
.input-field--error .input-field__control { border-color: #e05260; box-shadow: 0 0 0 3px rgba(224,82,96,.15); }
.input-field__error-msg { font-family: 'DM Sans', sans-serif; font-size: .8rem; color: #e05260; margin-top: 2px; }
</style>
