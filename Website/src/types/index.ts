export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: number; // en minutos
  imagen: string;
  categoria: 'facial' | 'corporal' | 'manos' | 'cabello';
}

export interface Cita {
  id: string;
  nombreCliente: string;
  telefono: string;
  email: string;
  servicioId: string;
  fecha: string;
  hora: string;
  notas?: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';
  fechaCreacion: string;
}

export interface CitaConServicio extends Cita {
  servicio: Servicio;
}
