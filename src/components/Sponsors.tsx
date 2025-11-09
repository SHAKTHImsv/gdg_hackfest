import { Sparkles } from 'lucide-react';

export default function Sponsors() {
 

  const platinumSponsors = [
    { name: 'GitHub', logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png' },
    { name: 'Microsoft Azure', logo: 'https://swimburger.net/media/ppnn3pcl/azure.png' },
  ];

  const goldSponsors = [
    {
      name: 'Amazon Web Services',
      logo:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/250px-Amazon_Web_Services_Logo.svg.png',
    },
    { name: 'MongoDB', logo: 'https://www.mongodb.com/assets/images/global/favicon.ico' },
    { name: 'Vercel', logo: 'https://assets.vercel.com/image/upload/front/favicon/vercel/180x180.png' },
  ];

  const partners = ['JetBrains', 'Postman', 'DigitalOcean', 'Figma', 'Notion', 'Discord'];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1e1e1e] to-[#000000]">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#ea4335]">Sponsors</span> & Partners
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Powered by industry leaders who believe in fostering innovation
          </p>
        </div>

        <div className="space-y-12">
          
            
            

          {/* Platinum Sponsors */}
          <div>
            <h3 className="text-xl font-bold text-center text-white mb-6">Platinum Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {platinumSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="backdrop-blur-xl bg-[#1e1e1e]/60 border border-white/10 rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center group"
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gold Sponsors */}
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {goldSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="backdrop-blur-xl bg-[#1e1e1e]/50 border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center group"
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="h-12 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Community Partners */}
          <div>
            <h3 className="text-xl font-bold text-center text-white mb-6">Community Partners</h3>
            <div className="backdrop-blur-xl bg-[#1e1e1e]/40 border border-white/10 rounded-3xl p-8 shadow-lg">
              <div className="flex flex-wrap justify-center gap-4">
                {partners.map((partner, index) => (
                  <div
                    key={index}
                    className="backdrop-blur-md bg-[#1e1e1e]/60 border border-white/10 px-6 py-3 rounded-full text-gray-300 font-semibold hover:scale-105 transition-transform duration-200 shadow-md"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
}
