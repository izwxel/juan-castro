// Datos del portafolio de Juan. Actualiza este archivo cuando quieras cambiar
// tu presentación, habilidades, proyectos o experiencia.

export interface Project {
  id: string;
  title: string;
  problem: string;
  role: string;
  stack: string[];
  result?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  group: string;
  items: { name: string; level?: 'A diario' | 'Con soltura' | 'Aprendiendo' }[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  wins: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const PROFILE = {
  name: 'Juan I. Castro L.',
  title: 'Estudiante de Desarrollo de Software',
  pitch:
    'Estudiante del área de tecnología con conocimientos de programación y experiencia en proyectos académicos. Soy responsable, proactivo y me adapto con facilidad; me gusta aprender, trabajar en equipo y buscar soluciones prácticas.',
  about: [
    'Actualmente estudio Desarrollo de Software en el Instituto Técnico Superior Especializado (ITSE). Me interesa seguir fortaleciendo mis conocimientos en programación y crear proyectos que resuelvan necesidades reales.',
    'También cuento con experiencia como ayudante general y verificador de inventario. Esos trabajos me han permitido desarrollar responsabilidad, organización, atención al detalle y colaboración con otras personas.',
    'Contacto: +507 6472-6371 · juancastro0806@gmail.com',
  ],
  email: 'juancastro0806@gmail.com',
  phone: '+507 6472-6371',
  whatsapp: 'https://wa.me/50764726371?text=Hola%20Juan%2C%20vi%20tu%20portafolio.',
  github: 'https://github.com/izwxel/juan-castro',
  linkedin: '',
  cvUrl: '',
};

export const SKILLS: SkillGroup[] = [
  {
    group: 'Habilidades personales',
    items: [
      { name: 'Liderazgo' },
      { name: 'Resolución de problemas' },
      { name: 'Trabajo en equipo' },
      { name: 'Atención al cliente' },
    ],
  },
  {
    group: 'Administración',
    items: [
      { name: 'Gestión administrativa' },
      { name: 'Elaboración de reportes' },
      { name: 'Análisis de datos' },
      { name: 'Organización de inventario' },
    ],
  },
  {
    group: 'Tecnología',
    items: [
      { name: 'Desarrollo de software' },
      { name: 'Programación' },
      { name: 'Herramientas tecnológicas' },
      { name: 'Unity y C#' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'polipolicopter',
    title: 'PoliPoliCopter',
    problem:
      'Videojuego arcade en el que el jugador guía un helicóptero, esquiva obstáculos y busca superar su puntuación.',
    role:
      'Proyecto académico: programación de mecánicas, niveles, objetos coleccionables y obstáculos.',
    stack: ['Unity', 'C#', 'Pixel art'],
  },
];

export const JOBS: Job[] = [
  {
    company: 'Aserradero TCL',
    role: 'Ayudante general',
    period: '2025–2026',
    wins: [
      'Apoyo en recepción, manipulación, clasificación y almacenamiento de productos de madera.',
      'Colaboración con el equipo para realizar las tareas de producción de manera organizada y eficiente.',
    ],
  },
  {
    company: 'Hielo Puro',
    role: 'Verificador de inventario',
    period: '2026',
    wins: [
      'Verificación, conteo y registro de productos terminados para mantener la exactitud del inventario.',
      'Apoyo en controles de carga, identificación de inconsistencias y coordinación de la producción y distribución.',
      'Cumplimiento de los procedimientos de seguridad, calidad y organización.',
    ],
  },
];

export const EDUCATION: string[] = [
  'Técnico en Desarrollo de Software — Instituto Técnico Superior Especializado (ITSE), 2024–2026 (en curso, jornada nocturna).',
  'Bachillerato Industrial en Electrónica — Centro Educativo Padre Fernando Guardia Jaén, 2018–2023.',
];

// Se deja vacío hasta contar con recomendaciones reales y autorizadas.
export const TESTIMONIALS: Testimonial[] = [];
