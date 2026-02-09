import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, DollarSign, ArrowRight, Sparkles } from 'lucide-react';
import { servicios, categorias } from '@/data/servicios';
import type { Servicio } from '@/types';

interface ServiciosProps {
  onSeleccionarServicio: (servicio: Servicio) => void;
}

export function Servicios({ onSeleccionarServicio }: ServiciosProps) {
  const [categoriaActiva, setCategoriaActiva] = useState<string>('todos');

  const serviciosFiltrados = categoriaActiva === 'todos'
    ? servicios
    : servicios.filter(s => s.categoria === categoriaActiva);

  return (
    <section id="servicios" className="py-20 lg:py-28 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Nuestros Servicios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Tratamientos Exclusivos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra amplia gama de servicios diseñados para cuidar tu belleza 
            y brindarte momentos de relajación absoluta.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categorias.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaActiva(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                categoriaActiva === cat.id
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-200'
                  : 'bg-white text-gray-600 hover:bg-rose-50 border border-gray-200'
              }`}
            >
              <span>{cat.icono}</span>
              <span>{cat.nombre}</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviciosFiltrados.map((servicio, index) => (
            <Card
              key={servicio.id}
              className="group overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={servicio.imagen}
                  alt={servicio.nombre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className="absolute top-3 right-3 bg-white/90 text-rose-700 hover:bg-white">
                  {servicio.categoria === 'facial' && '💆‍♀️'}
                  {servicio.categoria === 'corporal' && '🧖‍♀️'}
                  {servicio.categoria === 'manos' && '💅'}
                  {servicio.categoria === 'cabello' && '💇‍♀️'}
                </Badge>
              </div>

              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                  {servicio.nombre}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {servicio.descripcion}
                </p>

                {/* Price & Duration */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-rose-600 font-bold">
                    <DollarSign className="w-4 h-4" />
                    <span>{servicio.precio}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{servicio.duracion} min</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => onSeleccionarServicio(servicio)}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white group/btn"
                >
                  Agendar
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
