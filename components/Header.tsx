'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const getLinkHref = (section: string) => {
    return isHomePage ? `#${section}` : `/#${section}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm animate-slide-down">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600 hover:text-primary-700 transition-all duration-300 hover:scale-105">
            Nutricionista
          </Link>
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              href={getLinkHref('servicios')}
              className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium text-sm lg:text-base"
            >
              Servicios
            </Link>
            <Link
              href={getLinkHref('sobre-mi')}
              className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium text-sm lg:text-base"
            >
              Sobre Mí
            </Link>
            <Link
              href={getLinkHref('testimonios')}
              className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium text-sm lg:text-base"
            >
              Testimonios
            </Link>
            <Link
              href="/blog"
              className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium text-sm lg:text-base"
            >
              Blog
            </Link>
            <Link
              href={getLinkHref('contacto')}
              className="px-4 lg:px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium text-sm lg:text-base"
            >
              Contacto
            </Link>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
            aria-label="Menú"
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <Link
                href={getLinkHref('servicios')}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium py-2"
              >
                Servicios
              </Link>
              <Link
                href={getLinkHref('sobre-mi')}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium py-2"
              >
                Sobre Mí
              </Link>
              <Link
                href={getLinkHref('testimonios')}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium py-2"
              >
                Testimonios
              </Link>
              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium py-2"
              >
                Blog
              </Link>
              <Link
                href={getLinkHref('contacto')}
                onClick={() => setMenuOpen(false)}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium text-center"
              >
                Contacto
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

