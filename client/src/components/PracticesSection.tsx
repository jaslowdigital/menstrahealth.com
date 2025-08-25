import { CheckCircle, RotateCcw, WashingMachine, Sparkles, Shirt, Trash2, Droplets } from "lucide-react";

export default function PracticesSection() {
  return (
    <section id="practices" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="text-practices-title">
            Key Practices for Menstrual Hygiene
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-practices-description">
            Essential guidelines to maintain health, prevent infections, and promote comfort during menstruation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Women wellness and health consultation" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-practices"
            />
          </div>
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-pink" data-testid="card-product-change">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-6 h-6 text-primary-pink mr-3" />
                Product Choice and Change
              </h3>
              <p className="text-gray-600">
                Regularly changing menstrual products (pads, tampons, cups, or reusable cloths) is essential to prevent infections and irritation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-accent-green" data-testid="card-genital-hygiene">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-6 h-6 text-accent-green mr-3" />
                Genital Hygiene
              </h3>
              <p className="text-gray-600">
                Washing the genital area with mild, unscented soap and water is crucial, but avoid douching, as it can disrupt the natural balance of bacteria.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-pink" data-testid="card-hand-hygiene">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-6 h-6 text-primary-pink mr-3" />
                Hand Hygiene
              </h3>
              <p className="text-gray-600">
                Thoroughly washing hands before and after handling menstrual products is vital to prevent the spread of infections.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm" data-testid="card-clothing">
            <div className="w-12 h-12 bg-light-pink rounded-lg flex items-center justify-center mb-4">
              <Shirt className="w-6 h-6 text-primary-pink" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Appropriate Clothing</h3>
            <p className="text-gray-600">
              Wearing breathable, loose-fitting clothing, such as cotton underwear, can help prevent irritation and discomfort.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm" data-testid="card-disposal">
            <div className="w-12 h-12 bg-light-green rounded-lg flex items-center justify-center mb-4">
              <Trash2 className="w-6 h-6 text-accent-green" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Safe Disposal</h3>
            <p className="text-gray-600">
              Properly wrapping and disposing of used menstrual products in designated bins helps prevent environmental contamination.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm" data-testid="card-water-access">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Droplets className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Clean Water Access</h3>
            <p className="text-gray-600">
              Having access to clean water and private facilities for changing and disposal is crucial for maintaining hygiene.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
