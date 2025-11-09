import { useState } from 'react';
import { X, Users, Mail, Phone, Trophy } from 'lucide-react';

export default function Registration() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const perks = [
    {
      icon: Trophy,
      title: 'Win Prizes',
      description: 'Cash prizes, gadgets, and swag worth ₹2,00,000+',
    },
    {
      icon: Users,
      title: 'Network',
      description: 'Connect with mentors, judges, and fellow innovators',
    },
    {
      icon: Mail,
      title: 'Certificates',
      description: 'Official participation and winner certificates',
    },
    {
      icon: Phone,
      title: 'Free Food & Swag',
      description: 'Meals, snacks, drinks, and exclusive event merchandise',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1e1e1e] to-[#000000]">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to <span className="text-[#4285f4]">Hack?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Register now and secure your spot in the most exciting hackathon of 2025
          </p>
        </div>

        {/* Perks Section */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-[#4285f4]/20 via-[#34a853]/20 to-[#f9ab00]/20 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {perks.map((perk, index) => {
              const Icon = perk.icon;
              return (
                <div
                  key={index}
                  className="backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#4285f4] to-[#34a853] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{perk.title}</h3>
                  <p className="text-sm text-gray-400">{perk.description}</p>
                </div>
              );
            })}
          </div>

          {/* Registration Call-to-Action */}
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <p className="text-2xl font-bold text-white">Registration Deadline</p>
              <p className="text-lg text-gray-400">March 10, 2025 at 11:59 PM</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group relative px-10 py-5 bg-gradient-to-r from-[#4285f4] via-[#34a853] to-[#f9ab00] text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10">Register Your Team</span>
                <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </button>
            </div>

            <p className="text-sm text-gray-500">Team size: 2–4 members • Open to all students</p>
          </div>
        </div>

        {/* Guidelines */}
        <div className="backdrop-blur-xl bg-[#1e1e1e]/40 border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-white mb-6">Event Guidelines</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#4285f4] rounded-full mt-2 flex-shrink-0" />
                <p>Teams must consist of 2–4 members</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#34a853] rounded-full mt-2 flex-shrink-0" />
                <p>All team members must be current students</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f9ab00] rounded-full mt-2 flex-shrink-0" />
                <p>Projects must be built during the hackathon</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#ea4335] rounded-full mt-2 flex-shrink-0" />
                <p>Open-source contributions are encouraged</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#4285f4] rounded-full mt-2 flex-shrink-0" />
                <p>Code of conduct must be followed at all times</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#34a853] rounded-full mt-2 flex-shrink-0" />
                <p>Final submissions via GitHub by deadline</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative backdrop-blur-2xl bg-[#1e1e1e]/90 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-slide-up">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#2e2e2e] transition-colors duration-200"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4285f4] to-[#34a853] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Register Your Team</h3>
              <p className="text-sm text-gray-400">Fill out the form to secure your spot</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Team Name
                </label>
                <input
                  type="text"
                  placeholder="Enter team name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#1e1e1e]/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#4285f4] text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Team Lead Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#1e1e1e]/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#4285f4] text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Number of Members
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#1e1e1e]/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#4285f4] text-white">
                  <option>2 Members</option>
                  <option>3 Members</option>
                  <option>4 Members</option>
                </select>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-[#4285f4] to-[#34a853] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mt-6">
                Complete Registration
              </button>

              <p className="text-xs text-center text-gray-500">
                You'll receive a confirmation email with further details
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
