import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div 
                className="flex items-center cursor-pointer"
                onClick={() => scrollToSection('home')}
                data-testid="logo-home"
              >
                <img 
                  src="/logo.png" 
                  alt="Mensta Health Logo" 
                  className="h-14 w-auto object-contain"
                  style={{ maxWidth: '200px' }}
                />
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === '/' ? 'text-primary-pink' : 'text-gray-900 hover:text-primary-pink'
                }`}
                data-testid="nav-home"
              >
                Home
              </Link>
              <Link 
                href="/products"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === '/products' ? 'text-primary-pink' : 'text-gray-900 hover:text-primary-pink'
                }`}
                data-testid="nav-products"
              >
                Products
              </Link>
              <button 
                onClick={() => scrollToSection('practices')}
                className="text-gray-900 hover:text-primary-pink px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-practices"
              >
                Best Practices
              </button>
              <button 
                onClick={() => scrollToSection('barriers')}
                className="text-gray-900 hover:text-primary-pink px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-barriers"
              >
                Barriers
              </button>
              <button 
                onClick={() => scrollToSection('health')}
                className="text-gray-900 hover:text-primary-pink px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-health"
              >
                Health Impact
              </button>
              <button 
                onClick={() => scrollToSection('resources')}
                className="text-gray-900 hover:text-primary-pink px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-resources"
              >
                Resources
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary-pink text-white hover:bg-pink-600 transition-colors"
                data-testid="button-contact"
              >
                Contact
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-900 hover:text-primary-pink"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link 
              href="/"
              className={`block px-3 py-2 text-base font-medium w-full text-left ${
                location === '/' ? 'text-primary-pink' : 'text-gray-900 hover:text-primary-pink'
              }`}
              data-testid="mobile-nav-home"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/products"
              className={`block px-3 py-2 text-base font-medium w-full text-left ${
                location === '/products' ? 'text-primary-pink' : 'text-gray-900 hover:text-primary-pink'
              }`}
              data-testid="mobile-nav-products"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Products
            </Link>
            <button 
              onClick={() => scrollToSection('practices')}
              className="text-gray-900 hover:text-primary-pink block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-practices"
            >
              Best Practices
            </button>
            <button 
              onClick={() => scrollToSection('barriers')}
              className="text-gray-900 hover:text-primary-pink block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-barriers"
            >
              Barriers
            </button>
            <button 
              onClick={() => scrollToSection('health')}
              className="text-gray-900 hover:text-primary-pink block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-health"
            >
              Health Impact
            </button>
            <button 
              onClick={() => scrollToSection('resources')}
              className="text-gray-900 hover:text-primary-pink block px-3 py-2 text-base font-medium w-full text-left"
              data-testid="mobile-nav-resources"
            >
              Resources
            </button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary-pink text-white block mx-3 rounded-md"
              data-testid="mobile-button-contact"
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
