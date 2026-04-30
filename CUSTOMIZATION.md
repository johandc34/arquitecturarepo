# 🎨 Guía de Personalización del Portafolio

## 1️⃣ Información Personal

### Cambiar nombre y profesión

**Archivo**: `src/components/Hero.tsx`

```typescript
<h1 className="text-5xl md:text-7xl font-bold">
  Hola, soy{' '}
  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
    TU_NOMBRE  {/* Cambiar aquí */}
  </span>
</h1>

<p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
  TU_PROFESIÓN {/* Cambiar aquí */}
</p>
```

### Cambiar imagen de perfil

**Archivo**: `src/components/About.tsx`

Reemplaza la URL de la imagen:
```typescript
<img
  src="https://tu-imagen-url.jpg"  {/* Reemplazar URL */}
  alt="Profile"
  className="w-full h-full object-cover"
/>
```

## 2️⃣ Agregar Proyectos

### Agregar nuevo proyecto

**Archivo**: `src/data/portfolio.ts`

```typescript
export const projectsData: Project[] = [
  // ... proyectos existentes
  {
    id: 7,                              // ID único incremental
    title: 'Nombre del Proyecto',
    description: 'Descripción del proyecto...',
    image: 'https://imagen-url.jpg',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/usuario/repo',
    live: 'https://proyecto.vercel.app',
  },
];
```

### Estructura mínima de un proyecto:
- **id**: número único
- **title**: nombre del proyecto
- **description**: descripción breve (2-3 líneas)
- **image**: URL de la imagen de portada
- **technologies**: array con tecnologías usadas
- **github**: enlace al repositorio
- **live**: enlace al sitio en vivo

## 3️⃣ Cambiar Colores

### Colores globales

**Archivo**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: '#6366f1',      // Color principal (actual: índigo)
      secondary: '#ec4899',    // Color secundario (actual: rosa)
      dark: '#0f172a',         // Fondo oscuro
      light: '#f8fafc',        // Fondo claro
    },
  },
}
```

### Paletas de colores sugeridas:

**Moderna (Actual)**
- Primary: #6366f1 (Indigo)
- Secondary: #ec4899 (Rose)

**Profesional**
- Primary: #3b82f6 (Blue)
- Secondary: #1f2937 (Slate)

**Vibrante**
- Primary: #f59e0b (Amber)
- Secondary: #ef4444 (Red)

**Tech**
- Primary: #10b981 (Emerald)
- Secondary: #6366f1 (Indigo)

## 4️⃣ Agregar Habilidades

### Modificar sección de habilidades

**Archivo**: `src/data/portfolio.ts`

```typescript
export const skillsData: Skill[] = [
  {
    category: 'Nueva Categoría',
    skills: ['Habilidad 1', 'Habilidad 2', 'Habilidad 3'],
    level: 90,  // Porcentaje (0-100)
  },
  // ... más categorías
];
```

### Agregar soft skills

**Archivo**: `src/components/Skills.tsx` (línea ~150)

Modifica el array en el componente:
```typescript
{['Liderazgo', 'Comunicación', 'Tu Skill Aquí'].map((skill, index) => (
  // ...
))}
```

## 5️⃣ Redes Sociales

### Actualizar enlaces de redes

**Archivo**: `src/components/Hero.tsx` (línea ~90)

```typescript
<a
  href="https://github.com/tu-usuario"  {/* Cambiar aquí */}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="GitHub"
>
  <Github size={24} />
</a>
```

También en `src/components/Footer.tsx` (línea ~30)

## 6️⃣ Información de Contacto

### Cambiar email y teléfono

**Archivo**: `src/components/Contact.tsx` (línea ~50)

```typescript
{
  title: 'Email',
  value: 'tu@email.com',           {/* Cambiar */}
  href: 'mailto:tu@email.com',     {/* Cambiar */}
}
```

## 7️⃣ SEO y Meta Tags

### Actualizar información SEO

**Archivo**: `index.html`

```html
<meta name="description" content="TU DESCRIPCIÓN AQUÍ" />
<meta name="keywords" content="TUS, KEYWORDS, AQUÍ" />
<meta name="author" content="TU NOMBRE" />
<meta property="og:title" content="TU TÍTULO" />
```

### Structured Data (JSON-LD)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "TU NOMBRE",
  "url": "https://tu-dominio.com",
  "sameAs": [
    "https://github.com/tu-usuario",
    "https://linkedin.com/in/tu-usuario"
  ]
}
</script>
```

## 8️⃣ Tema Oscuro

### Forzar modo oscuro

En `src/hooks/useTheme.ts`:
```typescript
const [isDark, setIsDark] = useState(true); // true = oscuro, false = claro
```

## 9️⃣ Agregar Formulario de Contacto Real

### Opción 1: Emailjs

```bash
npm install @emailjs/browser
```

```typescript
import emailjs from '@emailjs/browser';

emailjs.init('PUBLIC_KEY'); // Obtener en emailjs.com

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await emailjs.send('service_id', 'template_id', formData);
    setIsSubmitted(true);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Opción 2: Formspree

```typescript
const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
};
```

## 🔟 Agregar Nuevas Secciones

### Crear una nueva sección

1. **Crear componente** en `src/components/NuevaSeccion.tsx`

```typescript
import { motion } from 'framer-motion';

export const NuevaSeccion = () => {
  return (
    <section id="nueva-seccion" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Nueva Sección
        </h2>
        {/* Tu contenido aquí */}
      </div>
    </section>
  );
};
```

2. **Importar en App.tsx**

```typescript
import { NuevaSeccion } from './components/NuevaSeccion';

function App() {
  return (
    <div>
      {/* ... componentes existentes */}
      <NuevaSeccion />
      {/* ... más componentes */}
    </div>
  );
}
```

3. **Agregar enlace en Navbar**

```typescript
const navLinks = [
  { label: 'Nueva Sección', id: 'nueva-seccion' }, // Agregar aquí
  // ... otros enlaces
];
```

## 📚 Animaciones Personalizadas

### Agregar animaciones Framer Motion

```typescript
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  <motion.p variants={itemVariants}>
    Contenido animado
  </motion.p>
</motion.div>
```

## 🎯 Checklist de Personalización

- [ ] Cambiar nombre y profesión
- [ ] Actualizar foto de perfil
- [ ] Agregar tus proyectos
- [ ] Actualizar tus habilidades
- [ ] Cambiar colores (opcional)
- [ ] Actualizar enlaces de redes sociales
- [ ] Cambiar información de contacto
- [ ] Actualizar meta tags SEO
- [ ] Cambiar el título del sitio
- [ ] Integrar formulario de contacto real
- [ ] Deploy en Vercel

---

**¡Listo para personalizar tu portafolio!** 🚀
