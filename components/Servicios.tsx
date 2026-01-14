interface Servicio {
  titulo: string;
  descripcion: string;
  icono: string;
}

const servicios: Servicio[] = [
  {
    titulo: 'Consulta Nutricional',
    descripcion: 'Evaluación completa de tu estado nutricional y diseño de un plan personalizado',
    icono: '🍎',
  },
  {
    titulo: 'Plan Alimentario',
    descripcion: 'Menús semanales adaptados a tus gustos, horarios y objetivos específicos',
    icono: '📋',
  },
  {
    titulo: 'Seguimiento Continuo',
    descripcion: 'Acompañamiento constante para asegurar el éxito de tu transformación',
    icono: '📊',
  },
  {
    titulo: 'Educación Nutricional',
    descripcion: 'Aprende a tomar decisiones alimentarias saludables de forma independiente',
    icono: '📚',
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 scroll-reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Mis Servicios
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Soluciones nutricionales integrales para mejorar tu calidad de vida
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {servicios.map((servicio, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-primary-100 hover:scale-105 hover:-translate-y-2 scroll-reveal"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 animate-float" style={{ animationDelay: `${index * 200}ms` }}>
                {servicio.icono}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                {servicio.titulo}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {servicio.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

