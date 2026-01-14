interface Testimonio {
  nombre: string;
  comentario: string;
  resultado: string;
}

const testimonios: Testimonio[] = [
  {
    nombre: 'María González',
    comentario:
      'Gracias a su plan nutricional, logré perder 15 kilos de forma saludable y sostenible. Me siento mejor que nunca.',
    resultado: 'Perdí 15 kg en 6 meses',
  },
  {
    nombre: 'Carlos Rodríguez',
    comentario:
      'El acompañamiento constante y los menús personalizados hicieron que cambiar mis hábitos fuera mucho más fácil.',
    resultado: 'Mejoré mi energía y vitalidad',
  },
  {
    nombre: 'Ana Martínez',
    comentario:
      'Aprendí a comer de forma equilibrada sin sentirme restringida. Su enfoque es realmente diferente.',
    resultado: 'Hábitos saludables permanentes',
  },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 scroll-reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Testimonios
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Historias reales de transformación y éxito
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {testimonios.map((testimonio, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-primary-100 hover:scale-105 hover:-translate-y-2 scroll-reveal"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-1 mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 animate-pulse-slow"
                    style={{ animationDelay: `${i * 100}ms` }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed italic">
                &ldquo;{testimonio.comentario}&rdquo;
              </p>
              <div className="border-t border-primary-200 pt-3 sm:pt-4">
                <p className="font-semibold text-gray-900 text-sm sm:text-base">{testimonio.nombre}</p>
                <p className="text-xs sm:text-sm text-primary-600">{testimonio.resultado}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

