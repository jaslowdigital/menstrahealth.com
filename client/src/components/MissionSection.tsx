import { GraduationCap, Shield, Users } from "lucide-react";

export default function MissionSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="text-mission-title">
            Our Mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed" data-testid="text-mission-description">
            Menstrual health and hygiene encompasses practices that promote physical and mental well-being during menstruation, 
            ensuring access to necessary products, facilities, and education for all women and girls.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-light-pink rounded-xl" data-testid="card-education">
            <div className="w-16 h-16 bg-primary-pink rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Education</h3>
            <p className="text-gray-600">Providing comprehensive knowledge about menstrual health and proper hygiene practices.</p>
          </div>

          <div className="text-center p-6 bg-light-green rounded-xl" data-testid="card-community">
            <div className="w-16 h-16 bg-accent-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Community</h3>
            <p className="text-gray-600">Building supportive communities to break stigmas and promote open conversations.</p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-xl" data-testid="card-advocacy">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Advocacy</h3>
            <p className="text-gray-600">Advocating for policies and programs that support menstrual health globally.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
