import { Calendar, MapPin, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#4285f4]/20 via-[#34a853]/20 to-[#f9ab00]/20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#4285f4]/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-[#34a853]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-[#f9ab00]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-[#ea4335]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="backdrop-blur-xl bg-[#1e1e1e]/30 border border-[#1e1e1e]/20 rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl max-w-5xl mx-auto animate-fade-in">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <span className="font-mono text-sm md:text-base text-[#4285f4] bg-[#4285f4]/10 px-4 py-2 rounded-full border border-[#4285f4]/30">
                #GDGOnCampus
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-slide-up">
              GDG 24 Hour
              <br />
              <span className="bg-gradient-to-r from-[#4285f4] via-[#34a853] to-[#f9ab00] bg-clip-text text-transparent">
                Hackfest 2025
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Powered by <span className="font-semibold text-[#4285f4]">GDG on Campus</span>
              <br />
              KSR College of Engineering, Tiruchengode
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base text-gray-400 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center gap-2 backdrop-blur-md bg-[#1e1e1e]/40 px-4 py-2 rounded-full border border-[#1e1e1e]/30">
                <Calendar className="w-4 h-4 text-[#4285f4]" />
                <span>March 15-16, 2025</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-md bg-[#1e1e1e]/40 px-4 py-2 rounded-full border border-[#1e1e1e]/30">
                <MapPin className="w-4 h-4 text-[#34a853]" />
                <span>KSR Campus</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-md bg-[#1e1e1e]/40 px-4 py-2 rounded-full border border-[#1e1e1e]/30">
                <Users className="w-4 h-4 text-[#f9ab00]" />
                <span>200+ Participants</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <button className="group relative px-8 py-4 bg-gradient-to-r from-[#4285f4] to-[#34a853] text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <span className="relative z-10">Register Now</span>
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </button>
              <button className="px-8 py-4 backdrop-blur-md bg-[#1e1e1e]/40 border border-[#1e1e1e]/30 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#4285f4]/50 rounded-full p-1">
          <div className="w-1.5 h-3 bg-[#4285f4] rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  );
}
