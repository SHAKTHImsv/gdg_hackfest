import { Code2, Lightbulb, Rocket, Trophy } from 'lucide-react';

export default function About() {
  const features = [
    { icon: Code2, title: '24 Hours of Coding', description: 'Non-stop innovation and collaboration in an immersive hackathon experience.', color: '#4285f4' },
    { icon: Lightbulb, title: 'Real-World Problems', description: 'Tackle challenges that matter and create solutions with real impact.', color: '#f9ab00' },
    { icon: Rocket, title: 'Learn & Build', description: 'Expand your skills with workshops, mentorship, and hands-on development.', color: '#34a853' },
    { icon: Trophy, title: 'Amazing Prizes', description: 'Compete for exciting rewards, certificates, and recognition.', color: '#ea4335' },
  ];

  return (
    <section className="py-20 px-4 bg-[#1e1e1e]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About the <span className="text-[#4285f4]">Hackfest</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            GDG 24 Hour Hackfest is an exciting opportunity for students and developers to come together,
            innovate, and build amazing projects. Hosted by GDG on Campus KSR College of Engineering,
            this event celebrates creativity, collaboration, and cutting-edge technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group backdrop-blur-lg bg-[#1e1e1e]/50 border border-[#f0f0f0]/30 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${feature.color}20` }}>
                  <Icon className="w-7 h-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="backdrop-blur-xl bg-gradient-to-r from-[#4285f4]/20 via-[#34a853]/20 to-[#f9ab00]/20 border border-[#f0f0f0]/30 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">What is GDG on Campus?</h3>
              <p className="text-gray-300 mb-4">
                Google Developer Groups (GDG) on Campus are university-based communities supported by Google Developers.
                These groups provide students with opportunities to learn about Google technologies, connect with peers,
                and build solutions that make a difference.
              </p>
              <p className="text-gray-300">
                At KSR College of Engineering, we're passionate about fostering innovation, learning, and collaboration
                among aspiring developers and tech enthusiasts.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="backdrop-blur-md bg-[#1e1e1e]/40 border border-[#f0f0f0]/30 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#4285f4] mb-2">200+</div>
                <div className="text-sm text-gray-300">Participants</div>
              </div>
              <div className="backdrop-blur-md bg-[#1e1e1e]/40 border border-[#f0f0f0]/30 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#34a853] mb-2">24</div>
                <div className="text-sm text-gray-300">Hours</div>
              </div>
              <div className="backdrop-blur-md bg-[#1e1e1e]/40 border border-[#f0f0f0]/30 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#f9ab00] mb-2">50+</div>
                <div className="text-sm text-gray-300">Projects</div>
              </div>
              <div className="backdrop-blur-md bg-[#1e1e1e]/40 border border-[#f0f0f0]/30 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#ea4335] mb-2">10+</div>
                <div className="text-sm text-gray-300">Mentors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
