import { IDS, img } from '../lib/images';

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  route: string;
  heroImage: string;
  features: string[];
  benefits: string[];
};

export const projects: Project[] = [
  {
    slug: 'wedding-website',
    number: '01',
    name: 'Wedding Website',
    tagline: 'Vuestra historia, vuestro espacio.',
    description:
      'Una página web a medida que cuenta vuestra historia, informa a los invitados y centraliza todo lo importante del día.',
    longDescription:
      'Una web personalizada donde vuestra historia cobra vida. Diseñada para compartir con los invitados cada detalle de la celebración, desde el primer encuentro hasta el último baile.',
    route: '/proyectos/wedding-website',
    heroImage: img(IDS.couple, 1600),
    features: [
      'Fotografía principal y presentación de la pareja',
      'Cuenta atrás hasta el gran día',
      'Historia de cómo os conocisteis',
      'Galería de fotografías',
      'Ubicación de ceremonia y celebración',
      'Programa detallado del día',
      'Información práctica para invitados',
    ],
    benefits: [
      'Un único lugar donde los invitados encuentran toda la información',
      'Reducción de mensajes y llamadas repetitivas',
      'Recuerdo digital que permanece después de la boda',
    ],
  },
  {
    slug: 'invitaciones',
    number: '02',
    name: 'Invitaciones digitales y RSVP',
    tagline: 'Una invitación que empieza a crear recuerdos.',
    description:
      'Invitaciones digitales elegantes con confirmación de asistencia integrada, acompañantes, alergias y mensajes personalizados.',
    longDescription:
      'Invitaciones que se abren como una experiencia. Diseño cuidado, animación suave y un formulario RSVP que recoge todo lo que necesitáis saber de cada invitado.',
    route: '/proyectos/invitaciones',
    heroImage: img(IDS.invitation, 1600),
    features: [
      'Diseño de invitación editorial',
      'Confirmación de asistencia interactiva',
      'Número de acompañantes',
      'Preferencias alimentarias y alergias',
      'Mensaje personalizado para los novios',
      'Optimizada para móvil',
    ],
    benefits: [
      'Ahorro de impresión y envío',
      'Gestión centralizada de confirmaciones',
      'Experiencia memorable desde el primer contacto',
    ],
  },
  {
    slug: 'organizador-mesas',
    number: '03',
    name: 'Organizador de mesas',
    tagline: 'Cada invitado, en su lugar.',
    description:
      'Herramienta visual para distribuir invitados entre mesas, controlar capacidades y seguir confirmaciones.',
    longDescription:
      'Un panel de planificación que os permite asignar cada invitado a su mesa, ver capacidades en tiempo real y mover personas con un simple gesto.',
    route: '/proyectos/organizador-mesas',
    heroImage: img(IDS.seating, 1600),
    features: [
      'Panel de invitados con búsqueda',
      'Mesas con capacidad visible',
      'Distribución drag & drop',
      'Contador de confirmados y pendientes',
      'Vista general del salón',
    ],
    benefits: [
      'Planificación visual e intuitiva',
      'Evita errores de capacidad',
      'Ajustes de última hora sin estrés',
    ],
  },
  {
    slug: 'album',
    number: '04',
    name: 'Álbum colaborativo',
    tagline: 'Todos los recuerdos, en un mismo lugar.',
    description:
      'Plataforma donde los invitados comparten sus fotografías mediante un código QR, reunidas en una galería común.',
    longDescription:
      'Un espacio compartido donde cada invitado aporta su mirada. Un código QR en las mesas y todas las fotografías del día se reúnen en una galería única.',
    route: '/proyectos/album',
    heroImage: img(IDS.album, 1600),
    features: [
      'Página de bienvenida personalizada',
      'Código QR de demostración',
      'Subida de fotografías desde el móvil',
      'Galería compartida',
      'Diseño optimizado para móviles',
    ],
    benefits: [
      'Recuerdos que de otro modo se perderían',
      'Participación de todos los invitados',
      'Galería viva del día de la boda',
    ],
  },
  {
    slug: 'guia-boda',
    number: '05',
    name: 'Agenda y guía de boda',
    tagline: 'Que nadie se pierda ningún momento.',
    description:
      'Guía digital con programa, horarios, ubicaciones, transporte, alojamiento y preguntas frecuentes.',
    longDescription:
      'Una guía de bolsillo digital para vuestros invitados: horarios, mapas, transporte, alojamiento y todo lo que necesitan para disfrutar sin preocupaciones.',
    route: '/proyectos/guia-boda',
    heroImage: img(IDS.guide, 1600),
    features: [
      'Programa completo con horarios',
      'Ubicación de ceremonia y banquete',
      'Mapa de localizaciones',
      'Información de transporte',
      'Alojamiento recomendado',
      'Dress code y preguntas frecuentes',
    ],
    benefits: [
      'Invitados informados y tranquilos',
      'Menos consultas el día de la boda',
      'Experiencia fluida para todos',
    ],
  },
  {
    slug: 'lista-regalos',
    number: '06',
    name: 'Lista de bodas y regalos',
    tagline: 'El mejor regalo es compartir el viaje.',
    description:
      'Página de regalos con lista, fondo para la luna de miel y experiencias que los invitados pueden regalar.',
    longDescription:
      'Una lista de regalos que va más allá de los objetos: experiencias, aportaciones a la luna de miel y objetivos visuales que hacen partícipes a vuestros invitados.',
    route: '/proyectos/lista-regalos',
    heroImage: img(IDS.gift, 1600),
    features: [
      'Presentación de la pareja',
      'Lista de regalos',
      'Fondo para la luna de miel',
      'Experiencias regalables',
      'Objetivo económico visual',
      'Progreso de aportaciones',
    ],
    benefits: [
      'Regalos alineados con vuestros sueños',
      'Transparencia y gratitud hacia los invitados',
      'Gestión sencilla sin intermediarios',
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);