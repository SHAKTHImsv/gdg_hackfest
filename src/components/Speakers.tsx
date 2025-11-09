import { Linkedin, Twitter, Github } from 'lucide-react';

export default function Speakers() {
  const speakers = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'AI Research Scientist',
      company: 'Google',
      bio: 'Expert in machine learning and neural networks with 15+ years of experience.',
      image:
        'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: '#4285f4', // gdg-blue
      socials: { linkedin: '#', twitter: '#', github: '#' },
    },
    {
      name: 'Priya Sharma',
      role: 'Senior Developer Advocate',
      company: 'Microsoft',
      bio: 'Cloud computing enthusiast and community builder passionate about tech education.',
      image:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: '#34a853', // gdg-green
      socials: { linkedin: '#', twitter: '#' },
    },
    {
      name: 'Arjun Mehta',
      role: 'Full Stack Developer',
      company: 'Amazon',
      bio: 'Specializes in scalable web applications and modern JavaScript frameworks.',
      image:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: '#f9ab00', // gdg-yellow
      socials: { linkedin: '#', github: '#' },
    },
    {
      name: 'Sneha Patel',
      role: 'Mobile Engineering Lead',
      company: 'Meta',
      bio: 'Android and Flutter expert building delightful mobile experiences.',
      image:
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: '#ea4335', // gdg-red
      socials: { linkedin: '#', twitter: '#', github: '#' },
    },
  ];

  const judges = [
    {
      name: 'Prof. Venkatesh Iyer',
      role: 'Dean of Engineering',
      company: 'KSR College',
      image:
        'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Karthik Ramanathan',
      role: 'Tech Entrepreneur',
      company: 'Startup Founder',
      image:
        'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Meera Krishnan',
      role: 'Product Manager',
      company: 'Adobe',
      image:
        'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1e1e1e] to-[#000000]">
      <div className="container mx-auto max-w-7xl">
        {/* SPEAKERS HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Core <span className="text-[#f9ab00]">Mentors</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Let's view our core members
          </p>
        </div>

        {/* SPEAKERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-[#1e1e1e]/60 border border-white/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `linear-gradient(to top, ${speaker.color}CC, transparent)`,
                  }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{speaker.name}</h3>
                <p className="text-sm font-semibold text-[#4285f4] mb-1">{speaker.role}</p>
                <p className="text-xs text-gray-400 mb-3">{speaker.company}</p>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{speaker.bio}</p>

                <div className="flex gap-3">
                  {speaker.socials.linkedin && (
                    <a
                      href={speaker.socials.linkedin}
                      className="w-8 h-8 backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
                    >
                      <Linkedin className="w-4 h-4 text-[#4285f4]" />
                    </a>
                  )}
                  {speaker.socials.twitter && (
                    <a
                      href={speaker.socials.twitter}
                      className="w-8 h-8 backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
                    >
                      <Twitter className="w-4 h-4 text-[#4285f4]" />
                    </a>
                  )}
                  {speaker.socials.github && (
                    <a
                      href={speaker.socials.github}
                      className="w-8 h-8 backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
                    >
                      <Github className="w-4 h-4 text-white" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* JUDGES HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet the <span className="text-[#34a853]">Judges</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Your projects will be evaluated by industry leaders and academic experts
          </p>
        </div>

        {/* JUDGES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {judges.map((judge, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-[#1e1e1e]/60 border border-white/10 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <img
                    src={judge.image}
                    alt={judge.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-[#4285f4] to-[#34a853] rounded-full flex items-center justify-center border-2 border-white/20 shadow-lg">
                  <span className="text-white text-xs font-bold">★</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{judge.name}</h3>
              <p className="text-sm font-semibold text-[#34a853] mb-1">{judge.role}</p>
              <p className="text-xs text-gray-400">{judge.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
