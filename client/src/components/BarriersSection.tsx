import { DollarSign, BookOpen, MessageCircle } from "lucide-react";

export default function BarriersSection() {
  return (
    <section id="barriers" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="text-barriers-title">
            Addressing Barriers to Menstrual Hygiene
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-barriers-description">
            Understanding and overcoming the challenges that prevent access to proper menstrual health and hygiene.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg" data-testid="card-period-poverty">
              <div className="flex items-start">
                <DollarSign className="w-8 h-8 text-red-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Period Poverty</h3>
                  <p className="text-gray-700">
                    Lack of access to affordable menstrual products, clean water, and safe sanitation facilities is a significant barrier for many women and girls, leading to missed school, work, and increased health risks.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-400 p-6 rounded-lg" data-testid="card-education-awareness">
              <div className="flex items-start">
                <BookOpen className="w-8 h-8 text-orange-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Education and Awareness</h3>
                  <p className="text-gray-700">
                    Lack of knowledge about menstrual hygiene can also lead to poor practices and increased health risks.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-lg" data-testid="card-stigma-shame">
              <div className="flex items-start">
                <MessageCircle className="w-8 h-8 text-purple-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Stigma and Shame</h3>
                  <p className="text-gray-700">
                    Openly discussing menstruation and menstrual hygiene can help reduce the stigma and shame associated with periods, promoting better hygiene practices, according to the World Health Organization (WHO).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Diverse women in health education discussion" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-barriers"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
