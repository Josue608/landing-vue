# Nexora Landing — Vue

Landing page construida con Vue 3 + Vite. Mismo diseño que la versión React.

---

## Estructura del proyecto

```
landing-vue/
├── index.html                  ← HTML raíz de la app (Vite)
├── src/
│   ├── views/
│   │   └── HomeView.vue        ← Vista principal (ensamblado de secciones)
│   ├── components/
│   │   ├── ui/                 ← Componentes reutilizables genéricos
│   │   │   ├── AppButton.vue
│   │   │   └── InputField.vue
│   │   ├── layout/             ← Estructura global de la página
│   │   │   ├── AppNavbar.vue
│   │   │   └── AppFooter.vue
│   │   └── sections/           ← Secciones específicas de la landing
│   │       ├── HeroSection.vue
│   │       ├── FeaturesSection.vue
│   │       └── ContactSection.vue
│   ├── styles/
│   │   └── globals.css         ← Variables CSS globales + reset
│   ├── utils/
│   │   └── validators.js       ← Lógica de validación del formulario
│   └── main.js                 ← Punto de entrada de la app
├── vite.config.js
├── package.json
└── README.md
```

---

## Cómo correr el proyecto

### Requisitos previos
- Node.js v18 o superior: https://nodejs.org
- npm (viene incluido con Node.js)

Verifica que los tengas instalados:
```bash
node --version
npm --version
```

### Paso 1 — Instalar dependencias
```bash
cd landing-vue
npm install
```

### Paso 2 — Iniciar el servidor de desarrollo
```bash
npm run dev
```
Abre en el navegador: http://localhost:5173

### Paso 3 — Build para producción
```bash
npm run build
```
Los archivos listos para subir quedan en la carpeta `dist/`.

Para previsualizar el build localmente:
```bash
npm run preview
```
Se abrirá en http://localhost:4173

---

## Cómo desplegar

### Opción A — Vercel (recomendado, gratis)
1. Sube la carpeta `landing-vue` a un repositorio GitHub
2. Entra a https://vercel.com y haz click en "New Project"
3. Importa el repositorio
4. Framework: Vue.js / Vite (se detecta solo)
5. Click "Deploy" — en 2 minutos tienes una URL pública

### Opción B — Netlify (gratis)
1. Sube a GitHub
2. En https://netlify.com → "Add new site" → "Import an existing project"
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click "Deploy site"

### Opción C — GitHub Pages
Agrega la base en `vite.config.js`:
```js
export default defineConfig({
  base: '/<NOMBRE_REPO>/',
  // ... resto de la config
})
```
Luego:
```bash
npm run build
npx gh-pages -d dist
```

---

## Componentes

| Componente      | Carpeta    | Descripción |
|-----------------|------------|-------------|
| InputField      | ui/        | Campo de formulario reutilizable con v-model (input y textarea) |
| AppButton       | ui/        | Botón con variantes primary/outline |
| AppNavbar       | layout/    | Barra de navegación fija con scroll y menú hamburger |
| AppFooter       | layout/    | Pie de página con links |
| HeroSection     | sections/  | Sección principal de bienvenida |
| FeaturesSection | sections/  | Grid de características con v-for |
| ContactSection  | sections/  | Formulario con validaciones y estado de éxito |

## Validaciones del formulario

| Campo   | Regla |
|---------|-------|
| Nombre  | Requerido · mínimo 2 caracteres |
| Email   | Requerido · formato válido |
| Asunto  | Requerido |
| Mensaje | Requerido · mínimo 10 caracteres |
