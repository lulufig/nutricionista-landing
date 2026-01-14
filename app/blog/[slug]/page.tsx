import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getArticuloPorSlug, getArticulosRecientes } from '@/lib/blog';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const articulo = getArticuloPorSlug(slug);

  if (!articulo) {
    return {
      title: 'Artículo no encontrado',
    };
  }

  return {
    title: `${articulo.titulo} | Blog de Nutrición`,
    description: articulo.descripcion,
  };
}

export default async function ArticuloPage({ params }: PageProps) {
  const { slug } = await params;
  const articulo = getArticuloPorSlug(slug);

  if (!articulo) {
    notFound();
  }

  const articulosRelacionados = getArticulosRecientes(3).filter(
    (a) => a.slug !== articulo.slug
  );

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16 md:pt-20">
      <article className="bg-gradient-to-br from-primary-50 to-white py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4 sm:mb-6 md:mb-8 text-xs sm:text-sm md:text-base"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M15 19l-7-7 7-7"></path>
              </svg>
              Volver al blog
            </Link>

            <div className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6">{articulo.imagen}</div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
              <span className="px-2 sm:px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs sm:text-sm font-medium">
                {articulo.categoria}
              </span>
              <span className="text-xs sm:text-sm text-gray-500">
                {new Date(articulo.fecha).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="text-xs sm:text-sm text-gray-500">
                {articulo.tiempoLectura} min de lectura
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8 leading-tight">
              {articulo.titulo}
            </h1>

            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 md:mb-12 pb-4 sm:pb-6 md:pb-8 border-b border-gray-200">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-600 font-bold text-sm sm:text-lg md:text-xl">N</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">{articulo.autor}</p>
                <p className="text-xs sm:text-sm text-gray-500">Nutricionista Certificada</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-sm sm:prose-base md:prose-lg lg:prose-xl max-w-none
              prose-headings:font-bold prose-headings:tracking-tight
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-base sm:prose-p:text-lg prose-p:mb-6
              prose-ul:text-gray-700 prose-ol:text-gray-700
              prose-li:text-gray-700 prose-li:leading-relaxed prose-li:mb-3
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-h2:text-2xl sm:prose-h2:text-3xl md:prose-h2:text-4xl 
              prose-h2:text-gray-900 prose-h2:font-bold prose-h2:mt-10 sm:prose-h2:mt-12 md:prose-h2:mt-16 
              prose-h2:mb-4 sm:prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-primary-200
              prose-h3:text-xl sm:prose-h3:text-2xl md:prose-h3:text-3xl
              prose-h3:text-primary-700 prose-h3:font-bold prose-h3:mt-8 sm:prose-h3:mt-10 
              prose-h3:mb-3 sm:prose-h3:mb-4
              prose-ul:list-disc prose-ul:pl-6 prose-ul:my-6 prose-ul:space-y-2
              prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-6 prose-ol:space-y-2
              prose-li:marker:text-primary-600 prose-li:pl-2"
            dangerouslySetInnerHTML={{ __html: articulo.contenido }}
          />

          <div className="mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 md:pt-12 border-t border-gray-200">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 shadow-lg hover:shadow-xl text-xs sm:text-sm md:text-base"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M15 19l-7-7 7-7"></path>
              </svg>
              Volver al blog
            </Link>
          </div>

          {articulosRelacionados.length > 0 && (
            <div className="mt-12 sm:mt-16 md:mt-20">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 md:mb-12">
              Artículos relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {articulosRelacionados.slice(0, 3).map((articulo) => (
                <Link
                  key={articulo.slug}
                  href={`/blog/${articulo.slug}`}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-primary-100 group p-4 sm:p-6 md:p-8"
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">{articulo.imagen}</div>
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs sm:text-sm text-gray-500">
                    <span>{articulo.categoria}</span>
                    <span>•</span>
                    <span>{articulo.tiempoLectura} min</span>
                  </div>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {articulo.titulo}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                    {articulo.descripcion}
                  </p>
                </Link>
              ))}
            </div>
            </div>
          )}
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}

