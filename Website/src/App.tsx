import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { Servicios } from '@/sections/Servicios';
import { Agendamiento } from '@/sections/Agendamiento';
import { MisCitas } from '@/sections/MisCitas';
import { Footer } from '@/sections/Footer';
import { useCitas } from '@/hooks/useCitas';
import type { Servicio } from '@/types';
import './App.css';

function App() {
  const { 
    citas, 
    isLoaded, 
    agregarCita, 
    cancelarCita, 
    eliminarCita,
    confirmarCita,
    completarCita 
  } = useCitas();
  
  const [servicioPreseleccionado, setServicioPreseleccionado] = useState<Servicio | null>(null);

  const handleAgendarClick = () => {
    const element = document.getElementById('agendar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSeleccionarServicio = (servicio: Servicio) => {
    setServicioPreseleccionado(servicio);
    handleAgendarClick();
    toast.success(`Servicio "${servicio.nombre}" seleccionado`, {
      description: 'Completa tus datos para agendar tu cita',
    });
  };

  const handleCitaAgendada = (citaData: {
    nombreCliente: string;
    telefono: string;
    email: string;
    servicioId: string;
    fecha: string;
    hora: string;
    notas?: string;
  }) => {
    agregarCita(citaData);
    setServicioPreseleccionado(null);
    
    // Scroll a mis citas después de agendar
    setTimeout(() => {
      const element = document.getElementById('mis-citas');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1500);
  };

  const handleCancelarCita = (id: string) => {
    cancelarCita(id);
    toast.info('Cita cancelada', {
      description: 'Tu cita ha sido cancelada exitosamente.',
    });
  };

  const handleEliminarCita = (id: string) => {
    eliminarCita(id);
    toast.success('Cita eliminada', {
      description: 'La cita ha sido eliminada de tu historial.',
    });
  };

  const handleConfirmarCita = (id: string) => {
    confirmarCita(id);
    toast.success('Cita confirmada', {
      description: 'Tu cita ha sido confirmada. ¡Te esperamos!',
    });
  };

  const handleCompletarCita = (id: string) => {
    completarCita(id);
    toast.success('Servicio completado', {
      description: 'Esperamos que hayas disfrutado tu experiencia.',
    });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-rose-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin" />
          <p className="text-rose-600 font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            fontFamily: 'inherit',
          },
        }}
      />
      
      <Navbar onAgendarClick={handleAgendarClick} />
      
      <main>
        <Hero onAgendarClick={handleAgendarClick} />
        <Servicios onSeleccionarServicio={handleSeleccionarServicio} />
        <Agendamiento 
          servicioPreseleccionado={servicioPreseleccionado}
          onCitaAgendada={handleCitaAgendada}
        />
        <MisCitas 
          citas={citas}
          onCancelarCita={handleCancelarCita}
          onEliminarCita={handleEliminarCita}
          onConfirmarCita={handleConfirmarCita}
          onCompletarCita={handleCompletarCita}
        />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
