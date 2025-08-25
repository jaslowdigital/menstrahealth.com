import { Button } from "@/components/ui/button";

export default function ResourcesSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="resources" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="text-resources-title">
            Promoting Menstrual Health and Hygiene
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-resources-description">
            Creating a supportive environment for menstrual health through education, access, and policy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Women discussing wellness and health" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-resources"
            />
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-primary-pink pl-6" data-testid="card-access">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Access to Products and Facilities</h3>
              <p className="text-gray-600">
                Providing affordable and accessible menstrual products, clean water, and safe sanitation facilities is crucial.
              </p>
            </div>

            <div className="border-l-4 border-accent-green pl-6" data-testid="card-education">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Education and Awareness</h3>
              <p className="text-gray-600">
                Educating girls and women about menstrual hygiene management can empower them to make informed choices and practice good hygiene.
              </p>
            </div>

            <div className="border-l-4 border-primary-pink pl-6" data-testid="card-breaking-silence">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Breaking the Silence</h3>
              <p className="text-gray-600">
                Encouraging open conversations about menstruation can help reduce stigma and shame, according to the World Health Organization (WHO).
              </p>
            </div>

            <div className="border-l-4 border-accent-green pl-6" data-testid="card-policies">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Supportive Policies and Programs</h3>
              <p className="text-gray-600">
                Governments and organizations should implement policies and programs that support menstrual health and hygiene.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary-pink to-accent-green rounded-2xl p-8 lg:p-12 text-center text-white" data-testid="section-cta">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">Ready to Take Action?</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join our community in promoting menstrual health awareness and breaking down barriers for women everywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-primary-pink px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              data-testid="button-join-community"
            >
              Join Our Community
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary-pink transition-colors"
              data-testid="button-download-resources"
            >
              Download Resources
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
