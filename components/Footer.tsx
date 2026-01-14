import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 sm:py-12 scroll-reveal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="animate-fade-in">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Nutricionista</h3>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Transformando vidas a través de la nutrición personalizada y el bienestar integral.
            </p>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a href="#servicios" className="hover:text-primary-400 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#sobre-mi" className="hover:text-primary-400 transition-colors">
                  Sobre Mí
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-primary-400 transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <a href="#contacto" className="hover:text-primary-400 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li>+34 600 000 000</li>
              <li className="break-all">hola@nutricionista.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} Nutricionista. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

