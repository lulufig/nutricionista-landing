export interface Articulo {
  slug: string;
  titulo: string;
  descripcion: string;
  contenido: string;
  fecha: string;
  autor: string;
  categoria: string;
  imagen: string;
  tiempoLectura: number;
}

export const articulos: Articulo[] = [
  {
    slug: 'alimentacion-equilibrada',
    titulo: 'Cómo lograr una alimentación equilibrada en tu día a día',
    descripcion:
      'Descubre los principios fundamentales para mantener una dieta balanceada que se adapte a tu estilo de vida y necesidades.',
    contenido: `
      <h2>¿Qué es una alimentación equilibrada?</h2>
      <p>Una alimentación equilibrada es aquella que proporciona todos los nutrientes necesarios para mantener una buena salud, en las cantidades adecuadas y según las necesidades individuales de cada persona.</p>
      
      <h2>Los pilares de una dieta balanceada</h2>
      <h3>1. Variedad de alimentos</h3>
      <p>Incluir alimentos de todos los grupos: frutas, verduras, cereales, proteínas y grasas saludables. Cada grupo aporta nutrientes específicos que nuestro cuerpo necesita.</p>
      
      <h3>2. Proporciones adecuadas</h3>
      <p>No se trata de eliminar grupos de alimentos, sino de consumirlos en las cantidades correctas. Un plato equilibrado debería contener:</p>
      <ul>
        <li>50% de verduras y hortalizas</li>
        <li>25% de proteínas (carne, pescado, legumbres)</li>
        <li>25% de hidratos de carbono complejos</li>
      </ul>
      
      <h3>3. Regularidad en las comidas</h3>
      <p>Mantener horarios regulares de comida ayuda a estabilizar los niveles de azúcar en sangre y evita los atracones. Se recomienda hacer 4-5 comidas al día.</p>
      
      <h2>Consejos prácticos</h2>
      <p>Planifica tus comidas con anticipación, incluye colores variados en tu plato (cada color aporta diferentes nutrientes) y bebe suficiente agua a lo largo del día.</p>
      
      <h2>Conclusión</h2>
      <p>Una alimentación equilibrada no es sinónimo de restricción, sino de equilibrio y variedad. Con pequeños cambios en tus hábitos diarios, puedes lograr grandes mejoras en tu salud.</p>
    `,
    fecha: '2024-01-15',
    autor: 'Nutricionista',
    categoria: 'Alimentación',
    imagen: '🍎',
    tiempoLectura: 5,
  },
  {
    slug: 'superalimentos-que-debes-conocer',
    titulo: '10 superalimentos que deberías incluir en tu dieta',
    descripcion:
      'Conoce los alimentos con mayor densidad nutricional que pueden potenciar tu salud y bienestar.',
    contenido: `
      <h2>¿Qué son los superalimentos?</h2>
      <p>Los superalimentos son aquellos que contienen una alta concentración de nutrientes esenciales, vitaminas, minerales y antioxidantes en relación con su contenido calórico.</p>
      
      <h2>Top 10 superalimentos</h2>
      
      <h3>1. Arándanos</h3>
      <p>Ricos en antioxidantes y vitamina C. Ayudan a combatir el envejecimiento celular y mejoran la salud cardiovascular.</p>
      
      <h3>2. Salmón</h3>
      <p>Excelente fuente de ácidos grasos omega-3, esenciales para la salud del cerebro y el corazón.</p>
      
      <h3>3. Espinacas</h3>
      <p>Altas en hierro, ácido fólico y vitamina K. Perfectas para mantener la salud ósea y prevenir la anemia.</p>
      
      <h3>4. Quinoa</h3>
      <p>Proteína completa de origen vegetal, rica en fibra y minerales. Ideal para dietas vegetarianas.</p>
      
      <h3>5. Aguacate</h3>
      <p>Rico en grasas saludables, fibra y potasio. Contribuye a la salud cardiovascular y la saciedad.</p>
      
      <h3>6. Nueces</h3>
      <p>Fuente de omega-3 vegetal, proteínas y antioxidantes. Un puñado al día puede mejorar la salud cerebral.</p>
      
      <h3>7. Brócoli</h3>
      <p>Rico en vitamina C, K y ácido fólico. Contiene compuestos que pueden ayudar a prevenir ciertos tipos de cáncer.</p>
      
      <h3>8. Avena</h3>
      <p>Alto contenido en fibra soluble, ayuda a regular el colesterol y mantener la saciedad.</p>
      
      <h3>9. Yogur griego</h3>
      <p>Rico en probióticos y proteínas. Favorece la salud digestiva y la masa muscular.</p>
      
      <h3>10. Té verde</h3>
      <p>Rico en antioxidantes como las catequinas. Puede ayudar a acelerar el metabolismo y mejorar la salud general.</p>
      
      <h2>Cómo incorporarlos</h2>
      <p>No necesitas consumir todos estos alimentos diariamente. Intenta incluir 2-3 de ellos en tu dieta semanal y varía para obtener todos sus beneficios.</p>
    `,
    fecha: '2024-01-10',
    autor: 'Nutricionista',
    categoria: 'Nutrición',
    imagen: '🥑',
    tiempoLectura: 7,
  },
  {
    slug: 'mitos-alimentacion',
    titulo: 'Desmontando los mitos más comunes sobre la alimentación',
    descripcion:
      'Aclaramos los mitos más extendidos sobre nutrición para que tomes decisiones informadas sobre tu alimentación.',
    contenido: `
      <h2>Mito 1: Los carbohidratos engordan</h2>
      <p>FALSO. Los carbohidratos son esenciales para nuestro organismo. El problema no son los carbohidratos en sí, sino el tipo y la cantidad. Los carbohidratos complejos (cereales integrales, legumbres) son necesarios y saludables.</p>
      
      <h2>Mito 2: Hay que comer 5 veces al día</h2>
      <p>DEPENDE. No hay una regla universal. Lo importante es encontrar el patrón de comidas que funcione mejor para ti. Algunas personas funcionan mejor con 3 comidas, otras con 5-6. Lo crucial es la calidad y cantidad total de alimentos.</p>
      
      <h2>Mito 3: Los alimentos light adelgazan</h2>
      <p>FALSO. Los productos light tienen menos calorías que sus versiones normales, pero no por eso adelgazan. Si consumes más cantidad porque piensas que "no engordan", puedes incluso consumir más calorías.</p>
      
      <h2>Mito 4: Hay que eliminar las grasas para perder peso</h2>
      <p>FALSO. Las grasas saludables son esenciales para nuestro organismo. Ayudan en la absorción de vitaminas, mantienen la salud hormonal y proporcionan saciedad. El problema son las grasas trans y el exceso de grasas saturadas.</p>
      
      <h2>Mito 5: El desayuno es la comida más importante</h2>
      <p>DEPENDE. Aunque el desayuno puede ser importante para algunas personas, no es universalmente la comida más importante. Lo importante es la calidad nutricional de todas tus comidas a lo largo del día.</p>
      
      <h2>Mito 6: Los productos integrales no engordan</h2>
      <p>FALSO. Los productos integrales tienen más fibra y nutrientes, pero también tienen calorías. Son mejores para la salud, pero la cantidad sigue siendo importante si buscas controlar el peso.</p>
      
      <h2>Conclusión</h2>
      <p>La nutrición es una ciencia compleja y cada persona es diferente. Lo mejor es consultar con un profesional que pueda darte recomendaciones personalizadas basadas en tus necesidades específicas.</p>
    `,
    fecha: '2024-01-05',
    autor: 'Nutricionista',
    categoria: 'Educación',
    imagen: '💡',
    tiempoLectura: 6,
  },
  {
    slug: 'meal-prep-guia-completa',
    titulo: 'Meal Prep: Guía completa para preparar tus comidas',
    descripcion:
      'Aprende a organizar y preparar tus comidas de la semana de forma eficiente y saludable.',
    contenido: `
      <h2>¿Qué es el Meal Prep?</h2>
      <p>El meal prep (preparación de comidas) consiste en planificar y preparar tus comidas con anticipación, generalmente para toda la semana. Esto te ayuda a ahorrar tiempo, dinero y mantener una alimentación más saludable.</p>
      
      <h2>Beneficios del Meal Prep</h2>
      <ul>
        <li><strong>Ahorro de tiempo:</strong> Preparas todo en una sesión en lugar de cocinar diariamente</li>
        <li><strong>Ahorro económico:</strong> Compras con planificación y reduces el desperdicio</li>
        <li><strong>Mejor control:</strong> Sabes exactamente qué comes y en qué cantidad</li>
        <li><strong>Menos tentaciones:</strong> Tienes comida saludable lista cuando tienes hambre</li>
      </ul>
      
      <h2>Pasos para empezar</h2>
      
      <h3>1. Planificación</h3>
      <p>Dedica 30 minutos a planificar tus comidas de la semana. Incluye desayunos, almuerzos, cenas y snacks. Considera tus horarios y preferencias.</p>
      
      <h3>2. Lista de compras</h3>
      <p>Haz una lista detallada de todo lo que necesitas. Organízala por secciones del supermercado para ser más eficiente.</p>
      
      <h3>3. Día de preparación</h3>
      <p>Elige un día (generalmente domingo) para preparar. Dedica 2-3 horas a cocinar y almacenar todo correctamente.</p>
      
      <h3>4. Almacenamiento</h3>
      <p>Usa recipientes herméticos de vidrio o plástico de calidad alimentaria. Etiqueta con fechas para controlar la frescura.</p>
      
      <h2>Recetas ideales para Meal Prep</h2>
      <ul>
        <li>Ensaladas en frascos (dressing abajo, verduras arriba)</li>
        <li>Proteínas asadas o al horno (pollo, pescado, tofu)</li>
        <li>Verduras al vapor o asadas</li>
        <li>Granos cocidos (arroz, quinoa, pasta)</li>
        <li>Sopas y guisos que mejoran con el tiempo</li>
      </ul>
      
      <h2>Consejos importantes</h2>
      <ul>
        <li>No prepares más de 4-5 días de antelación para mantener la frescura</li>
        <li>Almacena en el refrigerador a menos de 4°C</li>
        <li>Congela lo que no vayas a consumir en 3 días</li>
        <li>Calienta adecuadamente antes de consumir</li>
      </ul>
      
      <h2>Conclusión</h2>
      <p>El meal prep puede transformar tu relación con la comida y ayudarte a mantener hábitos más saludables sin sacrificar tiempo o sabor.</p>
    `,
    fecha: '2024-01-20',
    autor: 'Nutricionista',
    categoria: 'Recetas',
    imagen: '🍱',
    tiempoLectura: 8,
  },
];

export function getArticuloPorSlug(slug: string): Articulo | undefined {
  return articulos.find((articulo) => articulo.slug === slug);
}

export function getArticulosRecientes(limite?: number): Articulo[] {
  const ordenados = [...articulos].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
  return limite ? ordenados.slice(0, limite) : ordenados;
}

export function getArticulosPorCategoria(categoria: string): Articulo[] {
  return articulos.filter((articulo) => articulo.categoria === categoria);
}

