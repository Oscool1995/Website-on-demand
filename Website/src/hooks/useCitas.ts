import { useState, useEffect, useCallback } from 'react';
import type { Cita } from '@/types';

const STORAGE_KEY = 'belleza_citas';

export function useCitas() {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar citas del localStorage al iniciar
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCitas(parsed);
      } catch (e) {
        console.error('Error parsing citas:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Guardar citas cuando cambien
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(citas));
    }
  }, [citas, isLoaded]);

  const agregarCita = useCallback((nuevaCita: Omit<Cita, 'id' | 'fechaCreacion' | 'estado'>) => {
    const cita: Cita = {
      ...nuevaCita,
      id: Date.now().toString(),
      fechaCreacion: new Date().toISOString(),
      estado: 'pendiente',
    };
    setCitas(prev => [cita, ...prev]);
    return cita;
  }, []);

  const actualizarCita = useCallback((id: string, updates: Partial<Cita>) => {
    setCitas(prev =>
      prev.map(cita =>
        cita.id === id ? { ...cita, ...updates } : cita
      )
    );
  }, []);

  const eliminarCita = useCallback((id: string) => {
    setCitas(prev => prev.filter(cita => cita.id !== id));
  }, []);

  const cancelarCita = useCallback((id: string) => {
    setCitas(prev =>
      prev.map(cita =>
        cita.id === id ? { ...cita, estado: 'cancelada' as const } : cita
      )
    );
  }, []);

  const confirmarCita = useCallback((id: string) => {
    setCitas(prev =>
      prev.map(cita =>
        cita.id === id ? { ...cita, estado: 'confirmada' as const } : cita
      )
    );
  }, []);

  const completarCita = useCallback((id: string) => {
    setCitas(prev =>
      prev.map(cita =>
        cita.id === id ? { ...cita, estado: 'completada' as const } : cita
      )
    );
  }, []);

  const getCitasByFecha = useCallback((fecha: string) => {
    return citas.filter(cita => cita.fecha === fecha && cita.estado !== 'cancelada');
  }, [citas]);

  const getCitasPendientes = useCallback(() => {
    return citas.filter(cita => cita.estado === 'pendiente');
  }, [citas]);

  const getCitasProximas = useCallback(() => {
    const hoy = new Date().toISOString().split('T')[0];
    return citas.filter(cita => 
      cita.fecha >= hoy && 
      (cita.estado === 'pendiente' || cita.estado === 'confirmada')
    ).sort((a, b) => {
      const fechaA = new Date(`${a.fecha}T${a.hora}`);
      const fechaB = new Date(`${b.fecha}T${b.hora}`);
      return fechaA.getTime() - fechaB.getTime();
    });
  }, [citas]);

  return {
    citas,
    isLoaded,
    agregarCita,
    actualizarCita,
    eliminarCita,
    cancelarCita,
    confirmarCita,
    completarCita,
    getCitasByFecha,
    getCitasPendientes,
    getCitasProximas,
  };
}
