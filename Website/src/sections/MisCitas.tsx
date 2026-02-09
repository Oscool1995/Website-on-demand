import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText,
  CheckCircle2,
  XCircle,
  Trash2,
  AlertCircle,
  Sparkles,
  CalendarDays
} from 'lucide-react';
import { format, parseISO, isPast } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Cita } from '@/types';
import { servicios } from '@/data/servicios';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface MisCitasProps {
  citas: Cita[];
  onCancelarCita: (id: string) => void;
  onEliminarCita: (id: string) => void;
  onConfirmarCita: (id: string) => void;
  onCompletarCita: (id: string) => void;
}

const estadoConfig = {
  pendiente: { 
    label: 'Pendiente', 
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: AlertCircle 
  },
  confirmada: { 
    label: 'Confirmada', 
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: CheckCircle2 
  },
  cancelada: { 
    label: 'Cancelada', 
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: XCircle 
  },
  completada: { 
    label: 'Completada', 
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: CheckCircle2 
  },
};

export function MisCitas({ 
  citas, 
  onCancelarCita, 
  onEliminarCita,
  onConfirmarCita,
  onCompletarCita 
}: MisCitasProps) {
  const [activeTab, setActiveTab] = useState('proximas');

  const getServicio = (servicioId: string) => {
    return servicios.find(s => s.id === servicioId);
  };

  const citasProximas = citas.filter(c => 
    (c.estado === 'pendiente' || c.estado === 'confirmada') &&
    !isPast(parseISO(`${c.fecha}T${c.hora}`))
  ).sort((a, b) => {
    const fechaA = new Date(`${a.fecha}T${a.hora}`);
    const fechaB = new Date(`${b.fecha}T${b.hora}`);
    return fechaA.getTime() - fechaB.getTime();
  });

  const citasPasadas = citas.filter(c => 
    c.estado === 'completada' || 
    c.estado === 'cancelada' ||
    isPast(parseISO(`${c.fecha}T${c.hora}`))
  ).sort((a, b) => {
    const fechaA = new Date(`${a.fecha}T${a.hora}`);
    const fechaB = new Date(`${b.fecha}T${b.hora}`);
    return fechaB.getTime() - fechaA.getTime();
  });

  const renderCitaCard = (cita: Cita) => {
    const servicio = getServicio(cita.servicioId);
    const estado = estadoConfig[cita.estado];
    const EstadoIcon = estado.icon;
    const fechaCita = parseISO(`${cita.fecha}T${cita.hora}`);
    const esPasada = isPast(fechaCita);

    return (
      <Card key={cita.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
        <CardContent className="p-5">
          <div className="flex flex-col lg:flex-row lg:items-start gap-4">
            {/* Date Box */}
            <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex flex-col items-center justify-center text-white">
              <span className="text-2xl font-bold">{format(fechaCita, 'd')}</span>
              <span className="text-xs uppercase">{format(fechaCita, 'MMM', { locale: es })}</span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-gray-900">
                  {servicio?.nombre || 'Servicio no disponible'}
                </h3>
                <Badge variant="outline" className={`${estado.color} flex items-center gap-1`}>
                  <EstadoIcon className="w-3 h-3" />
                  {estado.label}
                </Badge>
              </div>

              <div className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-rose-500" />
                  <span>{cita.hora} ({servicio?.duracion || '--'} min)</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-rose-500" />
                  <span>{cita.nombreCliente}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-rose-500" />
                  <span>{cita.telefono}</span>
                </div>
                {cita.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-rose-500" />
                    <span className="truncate">{cita.email}</span>
                  </div>
                )}
              </div>

              {cita.notas && (
                <div className="flex items-start gap-2 text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
                  <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{cita.notas}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-row lg:flex-col gap-2">
              {(cita.estado === 'pendiente' || cita.estado === 'confirmada') && !esPasada && (
                <>
                  {cita.estado === 'pendiente' && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-green-600 border-green-200 hover:bg-green-50"
                      onClick={() => onConfirmarCita(cita.id)}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="hidden sm:inline ml-1">Confirmar</span>
                    </Button>
                  )}
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4" />
                        <span className="hidden sm:inline ml-1">Cancelar</span>
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>¿Cancelar cita?</AlertDialogTitle>
                        <AlertDialogDescription>
                          ¿Estás seguro de que deseas cancelar esta cita? 
                          Esta acción no se puede deshacer.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Mantener cita</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => onCancelarCita(cita.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Sí, cancelar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
              
              {/* Admin actions for demo purposes */}
              {cita.estado === 'confirmada' && !esPasada && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                  onClick={() => onCompletarCita(cita.id)}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="hidden sm:inline ml-1">Completar</span>
                </Button>
              )}

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Eliminar cita?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta cita se eliminará permanentemente de tu historial.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={() => onEliminarCita(cita.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Eliminar
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="mis-citas" className="py-20 lg:py-28 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-6">
            <CalendarDays className="w-4 h-4" />
            <span>Gestión de Citas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Mis Citas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Administra tus citas programadas y revisa tu historial de servicios.
          </p>
        </div>

        {citas.length === 0 ? (
          <Card className="border-0 shadow-xl">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-rose-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No tienes citas agendadas
              </h3>
              <p className="text-gray-600 mb-6">
                ¡Reserva tu primera cita y comienza tu experiencia de belleza!
              </p>
              <Button 
                onClick={() => document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-rose-600 hover:bg-rose-700"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Agendar Cita
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="proximas" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Próximas ({citasProximas.length})
              </TabsTrigger>
              <TabsTrigger value="historial" className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                Historial ({citasPasadas.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="proximas" className="space-y-4">
              {citasProximas.length === 0 ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-500">No tienes citas próximas programadas.</p>
                  </CardContent>
                </Card>
              ) : (
                citasProximas.map(renderCitaCard)
              )}
            </TabsContent>

            <TabsContent value="historial" className="space-y-4">
              {citasPasadas.length === 0 ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-500">No hay citas en tu historial.</p>
                  </CardContent>
                </Card>
              ) : (
                citasPasadas.map(renderCitaCard)
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </section>
  );
}
