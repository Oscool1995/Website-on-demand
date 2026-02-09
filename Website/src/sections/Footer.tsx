import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">Belleza & Elegancia</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tu centro de belleza de confianza donde la elegancia y el bienestar 
              se encuentran para crear experiencias únicas.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#servicios" 
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Nuestros Servicios
                </a>
              </li>
              <li>
                <a 
                  href="#agendar" 
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Agendar Cita
                </a>
              </li>
              <li>
                <a 
                  href="#mis-citas" 
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Mis Citas
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Promociones
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Blog de Belleza
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">Servicios</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-400">Tratamientos Faciales</span>
              </li>
              <li>
                <span className="text-gray-400">Masajes Terapéuticos</span>
              </li>
              <li>
                <span className="text-gray-400">Manicure y Pedicure</span>
              </li>
              <li>
                <span className="text-gray-400">Cuidado del Cabello</span>
              </li>
              <li>
                <span className="text-gray-400">Depilación</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Av. Principal 123, Colonia Centro<br />
                  Ciudad de México, CP 06000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-rose-500 flex-shrink-0" />
                <span className="text-gray-400">+1 234 567 890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-rose-500 flex-shrink-0" />
                <span className="text-gray-400">info@bellezayelegancia.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Lunes - Sábado: 9:00 - 19:00<br />
                  Domingo: Cerrado
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            {currentYear} Belleza & Elegancia. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-rose-400 transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-gray-500 hover:text-rose-400 transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
