export const validateContactForm = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'El nombre es requerido.';
  else if (fields.name.trim().length < 2) errors.name = 'Mínimo 2 caracteres.';
  if (!fields.email.trim()) errors.email = 'El correo es requerido.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Correo no válido.';
  if (!fields.subject.trim()) errors.subject = 'El asunto es requerido.';
  if (!fields.message.trim()) errors.message = 'El mensaje es requerido.';
  else if (fields.message.trim().length < 10) errors.message = 'Mínimo 10 caracteres.';
  return errors;
};
