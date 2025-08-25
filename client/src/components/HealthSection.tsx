import { AlertTriangle, Worm, Heart, Brain } from "lucide-react";

export default function HealthSection() {
  return (
    <section id="health" className="py-20 bg-light-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="text-health-title">
            Health Implications of Poor Menstrual Hygiene
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-health-description">
            Understanding the serious health consequences of inadequate menstrual hygiene practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm" data-testid="card-infections">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <Worm className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Infections</h3>
            </div>
            <p className="text-gray-600">
              Poor menstrual hygiene can lead to urinary tract infections, reproductive tract infections, and other infections.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm" data-testid="card-skin-irritation">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Skin Irritation and Infections</h3>
            </div>
            <p className="text-gray-600">
              Using dirty or unsuitable materials for menstruation can cause skin irritation, rashes, and infections.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm" data-testid="card-long-term">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <Heart className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Long-term Health Issues</h3>
            </div>
            <p className="text-gray-600">
              Repeated infections can increase the risk of cervical cancer and other complications, according to Medicover Hospitals.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm" data-testid="card-psychological">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <Brain className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Psychological Impact</h3>
            </div>
            <p className="text-gray-600">
              Menstrual hygiene challenges can cause anxiety, stress, and shame, impacting overall well-being.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
