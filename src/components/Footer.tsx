import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', color: '#4285f4' },
    { icon: Twitter, href: '#', color: '#4285f4' },
    { icon: Instagram, href: '#', color: '#ea4335' },
    { icon: Linkedin, href: '#', color: '#4285f4' },
    { icon: Youtube, href: '#', color: '#ea4335' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gdg-black to-gray-950 border-t border-gray-800">
      {/* Gradient accent line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#4285f4] via-[#34a853] via-[#f9ab00] to-[#ea4335]" />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4285f4] to-[#34a853] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h3 className="font-bold text-white">GDG on Campus</h3>
                <p className="text-gray-400 text-xs">KSR College</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building a community of passionate developers and innovators through learning, collaboration, and technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#about" className="hover:text-[#4285f4] transition-colors duration-200">About Event</a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#34a853] transition-colors duration-200">Schedule</a>
              </li>
              <li>
                <a href="#tracks" className="hover:text-[#f9ab00] transition-colors duration-200">Tracks</a>
              </li>
              <li>
                <a href="#speakers" className="hover:text-[#ea4335] transition-colors duration-200">Speakers</a>
              </li>
              <li>
                <a href="#register" className="hover:text-[#4285f4] transition-colors duration-200">Register</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-[#4285f4] transition-colors duration-200">Code of Conduct</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#34a853] transition-colors duration-200">FAQs</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#f9ab00] transition-colors duration-200">Event Guide</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ea4335] transition-colors duration-200">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4285f4] transition-colors duration-200">Terms & Conditions</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#4285f4] mt-0.5 flex-shrink-0" />
                <span>KSR College of Engineering, Tiruchengode, Tamil Nadu</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#34a853] flex-shrink-0" />
                <a href="mailto:gdg@ksrce.edu.in" className="hover:text-[#34a853] transition-colors duration-200">gdg@ksrce.edu.in</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#f9ab00] flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#f9ab00] transition-colors duration-200">+91 98765 43210</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 GDG on Campus KSR College of Engineering Tiruchengode
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Part of the <span className="text-[#4285f4] font-semibold">#GDGOnCampus</span> global community
              </p>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 backdrop-blur-md bg-gdg-black/60 border border-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 text-gray-400 hover:text-[#4285f4]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Made with ❤️ by the GDG on Campus KSR College team
          </p>
        </div>
      </div>
    </footer>
  );
}
