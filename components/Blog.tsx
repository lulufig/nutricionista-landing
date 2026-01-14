import Link from 'next/link';
import { getArticulosRecientes } from '@/lib/blog';

export default function Blog() {
  const articulos = getArticulosRecientes(3);

  return (
    <section id="blog" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 scroll-reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Blog de Nutrición
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Artículos y consejos para mejorar tu alimentación y bienestar
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-6 sm:mb-8 md:mb-12">
          {articulos.map((articulo, index) => (
            <Link
              key={articulo.slug}
              href={`/blog/${articulo.slug}`}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-primary-100 group hover:scale-105 hover:-translate-y-2 scroll-reveal"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-4 sm:p-6 md:p-8">
                <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 animate-float" style={{ animationDelay: `${index * 200}ms` }}>
                  {articulo.imagen}
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3 text-xs sm:text-sm text-gray-500">
                  <span>{articulo.categoria}</span>
                  <span>•</span>
                  <span>{articulo.tiempoLectura} min lectura</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {articulo.titulo}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-3">
                  {articulo.descripcion}
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm text-gray-500">
                    {new Date(articulo.fecha).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="text-primary-600 font-semibold text-xs sm:text-sm md:text-base group-hover:translate-x-1 transition-transform">
                    Leer más →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center scroll-reveal">
          <Link
            href="/blog"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base"
          >
            Ver todos los artículos
          </Link>
        </div>
      </div>
    </section>
  );
}

