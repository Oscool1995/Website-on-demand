import { Button } from '@/components/ui/button';
import { Calendar, Sparkles, Clock, Phone } from 'lucide-react';

interface HeroProps {
  onAgendarClick: () => void;
}

export function Hero({ onAgendarClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-rose-950/90 via-rose-900/80 to-rose-800/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-rose-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-rose-100 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Centro de Belleza Profesional</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Belleza &
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-pink-200">
              Elegancia
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-rose-100/90 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
            Descubre el arte de la belleza en un ambiente de tranquilidad y lujo. 
            Nuestros expertos están listos para realzar tu belleza natural.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-10 animate-fade-in-up animation-delay-300">
            <div className="flex items-center gap-2 text-rose-100/80">
              <Clock className="w-5 h-5" />
              <span className="text-sm">Horario Flexible</span>
            </div>
            <div className="flex items-center gap-2 text-rose-100/80">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm">Productos Premium</span>
            </div>
            <div className="flex items-center gap-2 text-rose-100/80">
              <Phone className="w-5 h-5" />
              <span className="text-sm">Atención Personalizada</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button
              onClick={onAgendarClick}
              size="lg"
              className="bg-white text-rose-900 hover:bg-rose-50 px-8 py-6 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Agendar Cita
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-full backdrop-blur-sm"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Servicios
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
