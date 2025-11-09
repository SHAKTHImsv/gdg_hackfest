import { Brain, Cloud, Smartphone, Globe, Database, Zap } from 'lucide-react';

export default function Tracks() {
  const tracks = [
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Build intelligent solutions using ML, NLP, computer vision, and AI-powered applications.',
      gradient: 'from-[#4285f4] to-[#1e1e1e]', // blue → black
      examples: ['Predictive Models', 'Chatbots', 'Image Recognition', 'Data Analytics'],
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Create modern, responsive web applications with cutting-edge frameworks and technologies.',
      gradient: 'from-[#34a853] to-[#1e1e1e]', // green → black
      examples: ['Progressive Web Apps', 'E-commerce', 'Social Platforms', 'SaaS Solutions'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Design and develop native or cross-platform mobile apps for Android and iOS.',
      gradient: 'from-[#f9ab00] to-[#1e1e1e]', // yellow → black
      examples: ['Android Apps', 'Flutter Apps', 'React Native', 'Mobile Games'],
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Leverage cloud platforms, containerization, and CI/CD for scalable solutions.',
      gradient: 'from-[#ea4335] to-[#1e1e1e]', // red → black
      examples: ['Cloud Infrastructure', 'Docker', 'Kubernetes', 'Serverless Apps'],
    },
    {
      icon: Database,
      title: 'Blockchain & Web3',
      description: 'Explore decentralized applications, smart contracts, and cryptocurrency solutions.',
      gradient: 'from-[#4285f4] to-[#1e1e1e]', // blue → black
      examples: ['DeFi Apps', 'NFT Platforms', 'Smart Contracts', 'DAO Tools'],
    },
    {
      icon: Zap,
      title: 'IoT & Hardware',
      description: 'Connect physical devices with software for innovative Internet of Things solutions.',
      gradient: 'from-[#34a853] to-[#1e1e1e]', // green → black
      examples: ['Smart Home', 'Wearables', 'Sensors', 'Automation'],
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1e1e1e] to-[#000000]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hackathon <span className="text-[#ea4335]">Tracks</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Choose your domain and build groundbreaking solutions across multiple technology tracks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track, index) => {
            const Icon = track.icon;
            return (
              <div
                key={index}
                className="group relative backdrop-blur-xl bg-[#1e1e1e]/60 border border-white/10 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${track.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${track.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{track.title}</h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">{track.description}</p>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Example Projects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {track.examples.map((example, i) => (
                        <span
                          key={i}
                          className="text-xs backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 px-3 py-1.5 rounded-full text-gray-300 hover:scale-105 transition-transform duration-200"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${track.gradient} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center backdrop-blur-xl bg-gradient-to-r from-[#f9ab00]/20 via-[#ea4335]/20 to-[#4285f4]/20 border border-white/10 rounded-2xl p-8">
          <p className="text-lg text-gray-300 mb-4">
            <span className="font-semibold text-[#4285f4]">Open Innovation Track:</span> Don't see your idea in these
            tracks? You can build anything that solves a real-world problem!
          </p>
          <p className="text-sm text-gray-400">
            Teams can participate in any track and cross-domain solutions are highly encouraged.
          </p>
        </div>
      </div>
    </section>
  );
}
