import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
// Badge component not used
import { CalendarIcon, Clock, User, Phone, Mail, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { format, isBefore, startOfToday } from 'date-fns';
import { es } from 'date-fns/locale';
import { servicios } from '@/data/servicios';
import type { Servicio } from '@/types';
import { cn } from '@/lib/utils';

interface AgendamientoProps {
  servicioPreseleccionado?: Servicio | null;
  onCitaAgendada: (cita: {
    nombreCliente: string;
    telefono: string;
    email: string;
    servicioId: string;
    fecha: string;
    hora: string;
    notas?: string;
  }) => void;
}

const horariosDisponibles = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

export function Agendamiento({ servicioPreseleccionado, onCitaAgendada }: AgendamientoProps) {
  const [date, setDate] = useState<Date>();
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    servicioId: servicioPreseleccionado?.id || '',
    hora: '',
    notas: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Actualizar servicio cuando cambia la preselección
  useEffect(() => {
    if (servicioPreseleccionado) {
      setFormData(prev => ({ ...prev, servicioId: servicioPreseleccionado.id }));
    }
  }, [servicioPreseleccionado]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !formData.hora || !formData.servicioId) return;

    setIsSubmitting(true);

    // Simular delay de procesamiento
    await new Promise(resolve => setTimeout(resolve, 800));

    onCitaAgendada({
      nombreCliente: formData.nombre,
      telefono: formData.telefono,
      email: formData.email,
      servicioId: formData.servicioId,
      fecha: format(date, 'yyyy-MM-dd'),
      hora: formData.hora,
      notas: formData.notas,
    });

    setIsSubmitting(false);
    setShowSuccess(true);

    // Reset form after 2 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        nombre: '',
        telefono: '',
        email: '',
        servicioId: '',
        hora: '',
        notas: '',
      });
      setDate(undefined);
    }, 2000);
  };

  const servicioSeleccionado = servicios.find(s => s.id === formData.servicioId);

  const isFormValid = 
    formData.nombre.trim() &&
    formData.telefono.trim() &&
    formData.servicioId &&
    date &&
    formData.hora;

  if (showSuccess) {
    return (
      <Card className="max-w-2xl mx-auto border-0 shadow-2xl">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            ¡Cita Agendada!
          </h3>
          <p className="text-gray-600">
            Tu cita ha sido registrada exitosamente. Te esperamos en nuestro centro de belleza.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <section id="agendar" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-6">
            <CalendarIcon className="w-4 h-4" />
            <span>Reserva tu Cita</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Agenda tu Experiencia
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecciona el servicio, fecha y hora que prefieras. 
            Te confirmaremos tu cita lo antes posible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <Card className="lg:col-span-2 border-0 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100">
              <CardTitle className="flex items-center gap-2 text-rose-900">
                <Sparkles className="w-5 h-5" />
                Datos de la Cita
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre" className="text-gray-700">
                      <User className="w-4 h-4 inline mr-1" />
                      Nombre Completo *
                    </Label>
                    <Input
                      id="nombre"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      placeholder="Tu nombre"
                      className="h-11"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono" className="text-gray-700">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Teléfono *
                    </Label>
                    <Input
                      id="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="Tu teléfono"
                      className="h-11"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="h-11"
                  />
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <Label htmlFor="servicio" className="text-gray-700">
                    <Sparkles className="w-4 h-4 inline mr-1" />
                    Servicio *
                  </Label>
                  <Select
                    value={formData.servicioId}
                    onValueChange={(value) => setFormData({ ...formData, servicioId: value })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Selecciona un servicio" />
                    </SelectTrigger>
                    <SelectContent>
                      {servicios.map((servicio) => (
                        <SelectItem key={servicio.id} value={servicio.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{servicio.nombre}</span>
                            <span className="text-rose-600 font-medium ml-4">${servicio.precio}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-700">
                      <CalendarIcon className="w-4 h-4 inline mr-1" />
                      Fecha *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-11 justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, 'PPP', { locale: es }) : 'Selecciona fecha'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => isBefore(date, startOfToday())}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-700">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Hora *
                    </Label>
                    <Select
                      value={formData.hora}
                      onValueChange={(value) => setFormData({ ...formData, hora: value })}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Selecciona hora" />
                      </SelectTrigger>
                      <SelectContent>
                        {horariosDisponibles.map((hora) => (
                          <SelectItem key={hora} value={hora}>
                            {hora}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notas" className="text-gray-700">
                    <FileText className="w-4 h-4 inline mr-1" />
                    Notas Adicionales
                  </Label>
                  <Textarea
                    id="notas"
                    value={formData.notas}
                    onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                    placeholder="¿Alguna preferencia o comentario especial?"
                    rows={3}
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full h-12 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-lg rounded-xl"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Procesando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Confirmar Cita
                    </span>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Summary */}
          <div className="space-y-6">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Resumen
                </h3>
                
                {servicioSeleccionado ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-rose-100 text-sm">Servicio</p>
                      <p className="font-semibold">{servicioSeleccionado.nombre}</p>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-rose-100 text-sm">Duración</p>
                        <p className="font-semibold">{servicioSeleccionado.duracion} min</p>
                      </div>
                      <div className="text-right">
                        <p className="text-rose-100 text-sm">Precio</p>
                        <p className="font-semibold text-2xl">${servicioSeleccionado.precio}</p>
                      </div>
                    </div>
                    {date && formData.hora && (
                      <div className="pt-4 border-t border-white/20">
                        <p className="text-rose-100 text-sm">Fecha y Hora</p>
                        <p className="font-semibold">
                          {format(date, 'EEEE, d MMMM', { locale: es })} - {formData.hora}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-rose-100 text-center py-8">
                    Selecciona un servicio para ver el resumen
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="border-0 shadow-lg bg-amber-50">
              <CardContent className="p-5">
                <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Política de Cancelación
                </h4>
                <p className="text-sm text-amber-800">
                  Puedes cancelar o reprogramar tu cita hasta 24 horas antes 
                  sin ningún costo adicional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
