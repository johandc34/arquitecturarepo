export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma de comercio electrónico completa con carrito de compras, pasarela de pagos y panel de administrador.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Aplicación de gestión de tareas con sincronización en tiempo real, colaboración en equipo y notificaciones.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop',
    technologies: ['React', 'Firebase', 'Redux', 'Tailwind CSS'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 3,
    title: 'Fitness Tracking Dashboard',
    description: 'Dashboard de seguimiento de fitness con gráficos interactivos, análisis de progreso y metas personalizadas.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
    technologies: ['React', 'Chart.js', 'PostgreSQL', 'Express'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Herramienta de análisis de redes sociales con métricas en tiempo real, reportes automáticos y predicciones.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
    technologies: ['React', 'Python', 'TensorFlow', 'D3.js'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 5,
    title: 'AI Content Generator',
    description: 'Generador de contenido impulsado por IA con múltiples modelos, personalización y exportación en varios formatos.',
    image: 'https://images.unsplash.com/photo-1677442d019cedc2e16cf9d52f1d14f0e2a5b0a5?w=500&h=300&fit=crop',
    technologies: ['React', 'OpenAI API', 'Node.js', 'Redis'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 6,
    title: 'Video Streaming Platform',
    description: 'Plataforma de transmisión de video con transcoding adaptativo, recomendaciones personalizadas e historial.',
    image: 'https://images.unsplash.com/photo-1551431009-381d36ac3a14?w=500&h=300&fit=crop',
    technologies: ['React', 'AWS', 'FFmpeg', 'WebSocket'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
];

export interface Education {
  school: string;
  degree: string;
  field: string;
  period: string;
  description: string;
}


export interface Skill {
  category: string;
  skills: string[];
  level: number; 
}

export const educationData: Education[] = [
  {
    school: 'Universidad Central de Colombia',
    degree: 'Ingeniero de Sistemas',
    field: 'Ingeniería de Sistemas',
    period: '2018 - 2023',
    description: 'Formación integral en desarrollo de software, arquitectura de sistemas, bases de datos, redes y seguridad informática.',
  },
];

export const skillsData: Skill[] = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js', 'JavaScript ES6+', 'CSS3/SCSS', 'Responsive Design'],
    level: 95,
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'Microservicios'],
    level: 90,
  },
  {
    category: 'DevOps & Cloud',
    skills: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'CI/CD', 'Linux', 'Jenkins', 'Nginx'],
    level: 85,
  },
  {
    category: 'Bases de Datos',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'MySQL', 'Elasticsearch', 'DynamoDB'],
    level: 88,
  },
  {
    category: 'Herramientas & Control de Versiones',
    skills: ['Git', 'GitHub', 'GitLab', 'Jira', 'Figma', 'Postman', 'VS Code'],
    level: 92,
  },
  {
    category: 'Idiomas',
    skills: ['Español (Nativo)', 'Inglés (Fluido)', 'Comunicación Técnica', 'Documentación'],
    level: 90,
  },
];
