import type { Servicio } from '@/types';

export const servicios: Servicio[] = [
  {
    id: '1',
    nombre: 'Limpieza Facial Profunda',
    descripcion: 'Tratamiento completo que incluye limpieza, exfoliación, extracción de impurezas, mascarilla hidratante y masaje facial. Ideal para revitalizar tu piel.',
    precio: 65,
    duracion: 60,
    imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    categoria: 'facial',
  },
  {
    id: '2',
    nombre: 'Tratamiento Anti-edad',
    descripcion: 'Rejuvenecimiento facial con productos de alta gama que reducen líneas de expresión y mejoran la elasticidad de la piel.',
    precio: 95,
    duracion: 75,
    imagen: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80',
    categoria: 'facial',
  },
  {
    id: '3',
    nombre: 'Masaje Relajante',
    descripcion: 'Masaje de cuerpo completo con aceites esenciales que alivia tensiones, mejora la circulación y promueve el bienestar general.',
    precio: 80,
    duracion: 60,
    imagen: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    categoria: 'corporal',
  },
  {
    id: '4',
    nombre: 'Masaje Descontracturante',
    descripcion: 'Técnica intensiva para aliviar contracturas musculares, dolores de espalda y cuello. Perfecto después de una semana estresante.',
    precio: 90,
    duracion: 60,
    imagen: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80',
    categoria: 'corporal',
  },
  {
    id: '5',
    nombre: 'Manicure Spa',
    descripcion: 'Cuidado completo de manos con limado, cutícula, exfoliación, mascarilla hidratante y esmaltado con los mejores productos.',
    precio: 35,
    duracion: 45,
    imagen: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    categoria: 'manos',
  },
  {
    id: '6',
    nombre: 'Pedicure Spa',
    descripcion: 'Tratamiento relajante para pies que incluye baño aromático, limado, cutícula, exfoliación y esmaltado.',
    precio: 45,
    duracion: 60,
    imagen: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80',
    categoria: 'manos',
  },
  {
    id: '7',
    nombre: 'Corte y Peinado',
    descripcion: 'Corte personalizado según tu tipo de rostro y estilo, incluye lavado, acondicionamiento y peinado profesional.',
    precio: 55,
    duracion: 60,
    imagen: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    categoria: 'cabello',
  },
  {
    id: '8',
    nombre: 'Coloración Profesional',
    descripcion: 'Tinte de alta calidad con técnicas modernas de aplicación. Incluye consulta de color, aplicación y tratamiento post-color.',
    precio: 85,
    duracion: 120,
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    categoria: 'cabello',
  },
  {
    id: '9',
    nombre: 'Tratamiento Hidratante Capilar',
    descripcion: 'Reparación intensiva para cabello dañado o seco. Devuelve el brillo, suavidad y salud a tu melena.',
    precio: 50,
    duracion: 45,
    imagen: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80',
    categoria: 'cabello',
  },
  {
    id: '10',
    nombre: 'Depilación Facial',
    descripcion: 'Eliminación de vello facial con cera tibia de alta calidad, dejando la piel suave y libre de irritaciones.',
    precio: 25,
    duracion: 30,
    imagen: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80',
    categoria: 'facial',
  },
  {
    id: '11',
    nombre: 'Envoltura Corporal',
    descripcion: 'Tratamiento detoxificante y reafirmante que incluye exfoliación, envoltura con algas o barro y hidratación.',
    precio: 110,
    duracion: 90,
    imagen: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80',
    categoria: 'corporal',
  },
  {
    id: '12',
    nombre: 'Uñas Acrílicas',
    descripcion: 'Aplicación de uñas acrílicas con diseño a tu elección. Incluye preparación de la uña natural y acabado profesional.',
    precio: 60,
    duracion: 90,
    imagen: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80',
    categoria: 'manos',
  },
];

export const getServicioById = (id: string): Servicio | undefined => {
  return servicios.find(s => s.id === id);
};

export const getServiciosByCategoria = (categoria: Servicio['categoria']) => {
  return servicios.filter(s => s.categoria === categoria);
};

export const categorias = [
  { id: 'todos', nombre: 'Todos los Servicios', icono: '✨' },
  { id: 'facial', nombre: 'Tratamientos Faciales', icono: '💆‍♀️' },
  { id: 'corporal', nombre: 'Masajes y Corporal', icono: '🧖‍♀️' },
  { id: 'manos', nombre: 'Manos y Pies', icono: '💅' },
  { id: 'cabello', nombre: 'Cabello', icono: '💇‍♀️' },
] as const;
