# 🥗 Landing Page Nutricionista

Landing page moderna y minimalista para nutricionista, desarrollada con Next.js 15, React 19, TypeScript y Tailwind CSS. Totalmente responsive y optimizada para SEO.

## ✨ Características

- 🎨 **Diseño Moderno y Minimalista** - Interfaz limpia y profesional
- 📱 **Totalmente Responsive** - Optimizado para todos los dispositivos
- ⚡ **Rendimiento Optimizado** - Next.js 15 con Server Components
- 📝 **Blog Integrado** - Sistema de blog con artículos de nutrición
- 🎯 **SEO Optimizado** - Metadata completa, Open Graph, sitemap
- ♿ **Accesible** - Cumple con estándares de accesibilidad web
- 🚀 **Listo para Producción** - Configurado para Vercel

## 🛠️ Tecnologías

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + Tailwind Typography
- **Deployment**: Vercel (recomendado)

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/lulufig/nutricionista-landing.git

# Entrar al directorio
cd nutricionista-landing

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🚀 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run start    # Servidor de producción
npm run lint     # Ejecutar ESLint
```

## 📁 Estructura del Proyecto

```
nutricionista-landing/
├── app/                 # App Router de Next.js
│   ├── blog/           # Páginas del blog
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Página de inicio
│   └── globals.css     # Estilos globales
├── components/         # Componentes React
│   ├── Blog.tsx
│   ├── Contacto.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Servicios.tsx
│   ├── SobreMi.tsx
│   └── Testimonios.tsx
├── lib/                # Utilidades y datos
│   └── blog.ts         # Datos del blog
└── public/             # Archivos estáticos
```

## 🌐 Deployment en Vercel

### Opción 1: Deploy desde GitHub

1. Sube tu código a GitHub
2. Ve a [Vercel](https://vercel.com)
3. Importa tu repositorio
4. Vercel detectará automáticamente Next.js
5. Click en "Deploy"

### Opción 2: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local` (opcional):

```env
# Ejemplo de variables de entorno
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

## 📝 Personalización

### Cambiar Contenido

- **Datos personales**: Edita `components/SobreMi.tsx`
- **Servicios**: Edita `components/Servicios.tsx`
- **Testimonios**: Edita `components/Testimonios.tsx`
- **Artículos del blog**: Edita `lib/blog.ts`
- **Información de contacto**: Edita `components/Contacto.tsx` y `components/Footer.tsx`

### Cambiar Colores

Los colores están definidos en `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Personaliza los colores aquí
  }
}
```

### Metadata y SEO

Edita `app/layout.tsx` para cambiar:
- Título del sitio
- Descripción
- Open Graph
- Twitter Cards

## 🎨 Características de Diseño

- **Paleta de colores**: Verde (primary) con gradientes sutiles
- **Tipografía**: Inter (Google Fonts)
- **Animaciones**: Transiciones suaves y hover effects
- **Iconos**: Emojis y SVGs inline

## 📱 Secciones de la Landing

1. **Hero** - Sección principal con call-to-action
2. **Servicios** - Grid de servicios ofrecidos
3. **Sobre Mí** - Información personal y credenciales
4. **Testimonios** - Reseñas de clientes
5. **Blog** - Últimos artículos de nutrición
6. **Contacto** - Formulario de contacto
7. **Footer** - Enlaces y información adicional

## 🔍 SEO

El proyecto incluye:
- ✅ Metadata completa
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ URLs semánticas
- ✅ Contenido estructurado

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usarlo como base para tu portfolio o proyecto personal.

## 👨‍💻 Autor

Desarrollado como proyecto de portfolio.

## 🙏 Agradecimientos

- Next.js por el framework increíble
- Tailwind CSS por el sistema de diseño
- Vercel por el hosting gratuito

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!
