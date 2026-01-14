export default function SobreMi() {
  return (
    <section id="sobre-mi" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="scroll-reveal">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                Sobre Mí
              </h2>
              <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                Soy nutricionista certificada con más de 10 años de experiencia ayudando a personas
                a alcanzar sus objetivos de salud y bienestar a través de la alimentación.
              </p>
              <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                Mi enfoque se basa en crear planes nutricionales personalizados que se adaptan a tu
                estilo de vida, preferencias y necesidades específicas, sin dietas restrictivas ni
                soluciones temporales.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Creo firmemente que la nutrición es la base de una vida saludable y estoy aquí para
                acompañarte en cada paso del camino.
              </p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg scroll-reveal hover:scale-105 transition-transform duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-3 sm:gap-4 animate-slide-in-right" style={{ animationDelay: '100ms' }}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-600 font-bold text-sm sm:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Nutricionista Certificada</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Colegio de Nutricionistas</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 animate-slide-in-right" style={{ animationDelay: '200ms' }}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-600 font-bold text-sm sm:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">10+ Años de Experiencia</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Cientos de pacientes satisfechos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 animate-slide-in-right" style={{ animationDelay: '300ms' }}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-600 font-bold text-sm sm:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Enfoque Personalizado</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Planes adaptados a cada persona</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

