import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-br from-light-pink to-light-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Empowering Women Through 
              <span className="text-primary-pink"> Menstrual Health</span> 
              Education
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Comprehensive resources, education, and support for menstrual health and hygiene. 
              Breaking stigmas, promoting wellness, and ensuring every woman has access to the knowledge and products she needs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection('practices')}
                className="bg-primary-pink text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-pink-600 transition-colors"
                data-testid="button-learn-practices"
              >
                Learn Best Practices
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection('resources')}
                className="border-2 border-accent-green text-accent-green px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-green hover:text-white transition-colors"
                data-testid="button-find-resources"
              >
                Find Resources
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Smiling healthcare professional"
              className="rounded-xl shadow-2xl w-full h-auto"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
