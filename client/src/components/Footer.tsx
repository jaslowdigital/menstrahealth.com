import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4" data-testid="footer-brand">
            <img 
              src="/logo.png" 
              alt="Mensta Health Logo" 
              className="h-20 w-auto object-contain"
              style={{ maxWidth: '250px' }}
            />
            <p className="text-gray-300">
              Empowering women through comprehensive menstrual health education and resources.
            </p>
            <div className="flex space-x-4">
              <button 
                className="text-gray-300 hover:text-primary-pink transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5" />
              </button>
              <button 
                className="text-gray-300 hover:text-primary-pink transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </button>
              <button 
                className="text-gray-300 hover:text-primary-pink transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div data-testid="footer-resources">
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('practices')}
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-hygiene-practices"
                >
                  Hygiene Practices
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('barriers')}
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-addressing-barriers"
                >
                  Addressing Barriers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('health')}
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-health-impact"
                >
                  Health Impact
                </button>
              </li>
              <li>
                <button 
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-download-guide"
                >
                  Download Guide
                </button>
              </li>
            </ul>
          </div>
          
          <div data-testid="footer-support">
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-contact-us"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-faq"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button 
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-help-center"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  className="text-gray-300 hover:text-primary-pink transition-colors"
                  data-testid="link-community"
                >
                  Community
                </button>
              </li>
            </ul>
          </div>
          
          <div data-testid="footer-newsletter">
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-300 mb-4">Stay updated with the latest in menstrual health</p>
            <div className="flex">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 rounded-r-none text-gray-800"
                data-testid="input-email"
              />
              <Button 
                className="bg-primary-pink rounded-l-none hover:bg-pink-700 transition-colors"
                data-testid="button-subscribe"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300" data-testid="footer-copyright">
          <p>&copy; 2024 Mensta Health. All rights reserved. | menstrahealth.com</p>
        </div>
      </div>
    </footer>
  );
}
