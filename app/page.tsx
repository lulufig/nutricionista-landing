import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Servicios from '@/components/Servicios';
import SobreMi from '@/components/SobreMi';
import Testimonios from '@/components/Testimonios';
import Blog from '@/components/Blog';
import Contacto from '@/components/Contacto';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Servicios />
      <SobreMi />
      <Testimonios />
      <Blog />
      <Contacto />
      <Footer />
    </main>
  );
}

