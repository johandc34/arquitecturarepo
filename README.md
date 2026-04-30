# 🚀 Portafolio Profesional - Juan Dev

Un portafolio moderno y profesional construido con **React**, **Vite**, **Tailwind CSS** y **Framer Motion**. Incluye todas las características esenciales para un desarrollador.

## ✨ Características

- ✅ **Navbar fijo** con navegación suave
- ✅ **Hero Section** con animaciones atractivas
- ✅ **About Me** con estadísticas
- ✅ **Sección de Proyectos** con tarjetas interactivas
- ✅ **Habilidades** con barras de progreso animadas
- ✅ **Formulario de Contacto** funcional
- ✅ **Footer** completo con redes sociales
- ✅ **Modo Oscuro** (Dark Mode)
- ✅ **Responsive Design** (Mobile First)
- ✅ **Animaciones Framer Motion**
- ✅ **SEO Optimizado**
- ✅ **Accesibilidad Básica** (WCAG)
- ✅ **Deploy listo para Vercel**

## 🛠️ Stack Tecnológico

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Icons**: Lucide React
- **Gestión de Estado**: React Hooks
- **Deploy**: Vercel-ready

## 📁 Estructura del Proyecto

```
mi-portfolio/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/              # Custom hooks
│   │   ├── useTheme.ts
│   │   └── useScrollAnimation.ts
│   ├── data/               # Datos estáticos
│   │   └── portfolio.ts    # Proyectos y habilidades
│   ├── utils/              # Funciones utilitarias
│   │   └── scrollUtils.ts
│   ├── styles/             # Estilos adicionales
│   ├── App.tsx             # Componente principal
│   ├── App.css             # Estilos de App
│   ├── index.css           # Estilos globales
│   └── main.tsx            # Entrada de React
├── index.html              # HTML principal (SEO optimizado)
├── tailwind.config.js      # Configuración de Tailwind
├── postcss.config.js       # Configuración de PostCSS
├── vite.config.ts          # Configuración de Vite
├── tsconfig.json           # Configuración de TypeScript
├── package.json            # Dependencias
└── README.md               # Este archivo
```

## 🚀 Comenzar

### Requisitos previos
- Node.js (v18 o superior)
- npm o yarn

### Instalación

1. **Clonar el repositorio** (o usar los archivos descargados)
```bash
cd mi-portfolio
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Instalar dependencias adicionales** (si falta algo)
```bash
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion lucide-react
```

### Desarrollo

Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Construcción para producción

```bash
npm run build
```

Esto crea una carpeta `dist` con los archivos optimizados.

### Vista previa de producción

```bash
npm run preview
```

## 🎨 Personalización

### Cambiar colores y datos

1. **Colores principales** - Edita `tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Color principal
  secondary: '#ec4899',  // Color secundario
}
```

2. **Datos del portafolio** - Edita `src/data/portfolio.ts`:
```typescript
export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Tu Proyecto',
    description: 'Descripción...',
    image: 'URL-imagen',
    technologies: ['React', 'Node.js'],
    github: 'https://github.com/...',
    live: 'https://ejemplo.com',
  },
  // ... más proyectos
];
```

3. **Información personal** - Edita `src/components/Hero.tsx`, `src/components/About.tsx`, etc.

### Cambiar fuentes

En `tailwind.config.js`:
```javascript
theme: {
  fontFamily: {
    sans: ['Poppins', 'sans-serif'],
  },
}
```

## 📧 Formulario de contacto

Actualmente el formulario es simulado (muestra un mensaje de éxito). Para integrarlo con un servicio real:

1. **Emailjs** - Integración simple con correo
2. **Formspree** - Servicio sin backend
3. **Sendgrid** - API profesional
4. **Tu propio backend** - Node.js + Nodemailer

Ejemplo con Emailjs:
```typescript
import emailjs from '@emailjs/browser';

emailjs.init('PUBLIC_KEY');

const response = await emailjs.send('service_id', 'template_id', {
  from_name: formData.name,
  from_email: formData.email,
  message: formData.message,
});
```

## 🌐 Deploy en Vercel

### Opción 1: Con Git

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Conecta tu repositorio
4. Vercel detectará automáticamente que es un proyecto Vite + React
5. ¡Listo! Tu sitio estará en línea

### Opción 2: CLI de Vercel

```bash
npm install -g vercel
vercel
```

### Variables de entorno (si las necesitas)

Crea un archivo `.env.local`:
```
VITE_API_URL=https://tu-api.com
VITE_CONTACT_EMAIL=tu@email.com
```

## ♿ Accesibilidad

El proyecto incluye:
- ✅ Atributos `aria-label` en elementos interactivos
- ✅ Contraste de colores WCAG AA
- ✅ Navegación por teclado
- ✅ Estructura semántica HTML
- ✅ Links con contexto claro

## 📱 Responsive Design

Breakpoints utilizados:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ⚡ Optimización

- 🔍 SEO optimizado con metaetiquetas
- 📦 JSON-LD para structured data
- 🎬 Animaciones suaves con Framer Motion
- 🎨 Tailwind CSS con purge automático
- 🚀 Build optimizado con Vite

## 🤝 Contribuciones

Este es un proyecto personal. Siéntete libre de:
- ✅ Personalizar los colores
- ✅ Modificar el contenido
- ✅ Agregar más secciones
- ✅ Cambiar las animaciones

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo licencia MIT.

## 📞 Contacto

Para preguntas o sugerencias:
- Email: contact@example.com
- GitHub: [@tuusuario](https://github.com)
- LinkedIn: [Tu nombre](https://linkedin.com)

---

**Hecho con ❤️ por Juan Dev**
