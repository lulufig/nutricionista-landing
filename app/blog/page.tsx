import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getArticulosRecientes } from '@/lib/blog';

export const metadata = {
  title: 'Blog de Nutrición | Artículos y Consejos',
  description: 'Descubre artículos sobre nutrición, alimentación saludable y bienestar',
};

export default function BlogPage() {
  const articulos = getArticulosRecientes();

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16 md:pt-20">
      <div className="bg-gradient-to-br from-primary-50 to-white py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6 px-2">
              Blog de Nutrición
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Artículos, consejos y guías para mejorar tu alimentación y alcanzar tus objetivos de salud
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
          {articulos.map((articulo) => (
            <Link
              key={articulo.slug}
              href={`/blog/${articulo.slug}`}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-primary-100 group"
            >
              <div className="p-4 sm:p-6 md:p-8">
                <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">{articulo.imagen}</div>
                <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3 text-xs sm:text-sm text-gray-500">
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full font-medium text-xs">
                    {articulo.categoria}
                  </span>
                  <span>•</span>
                  <span>{articulo.tiempoLectura} min</span>
                </div>
                <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {articulo.titulo}
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-3">
                  {articulo.descripcion}
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gray-100">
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
      </div>
      </div>
      <Footer />
    </main>
  );
}

