import { Clock, Coffee, Flag, Lightbulb, Monitor, Trophy } from 'lucide-react';

export default function EventDetails() {
  const schedule = [
    { time: '09:00 AM', title: 'Registration & Check-in', description: 'Welcome participants and team formation', icon: Flag, color: '#4285f4' },
    { time: '10:00 AM', title: 'Opening Ceremony', description: 'Kickoff event, rules briefing, and problem statement reveal', icon: Lightbulb, color: '#f9ab00' },
    { time: '11:00 AM', title: 'Hacking Begins!', description: '24 hours of non-stop coding and innovation', icon: Monitor, color: '#34a853' },
    { time: '02:00 PM', title: 'Lunch Break', description: 'Refuel and network with fellow hackers', icon: Coffee, color: '#ea4335' },
    { time: '06:00 PM', title: 'Workshop Sessions', description: 'Technical workshops and mentorship rounds', icon: Lightbulb, color: '#4285f4' },
    { time: '12:00 AM', title: 'Midnight Snacks', description: 'Keep the energy going through the night', icon: Coffee, color: '#f9ab00' },
    { time: '08:00 AM', title: 'Breakfast & Final Push', description: 'Last hours to complete your projects', icon: Coffee, color: '#34a853' },
    { time: '11:00 AM', title: 'Submissions Close', description: 'Final project submissions and demos preparation', icon: Clock, color: '#ea4335' },
    { time: '12:00 PM', title: 'Project Presentations', description: 'Showcase your innovations to judges', icon: Monitor, color: '#4285f4' },
    { time: '03:00 PM', title: 'Results & Closing', description: 'Winner announcements and prize distribution', icon: Trophy, color: '#f9ab00' },
  ];

  return (
    <section className="py-20 px-4 bg-[#1e1e1e]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Event <span className="text-[#34a853]">Schedule</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            A carefully planned 24-hour journey from ideation to implementation
          </p>
        </div>

        <div className="backdrop-blur-xl bg-[#1e1e1e]/50 border border-[#ccc]/30 rounded-3xl p-6 md:p-10 mb-12 shadow-xl">
          <div className="space-y-6">
            {schedule.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-shrink-0 ${isEven ? 'md:text-right' : 'md:text-left'} md:w-32`}>
                    <span className="font-mono font-semibold" style={{ color: item.color }}>
                      {item.time}
                    </span>
                  </div>

                  <div className="flex-shrink-0">
                    <div
                      className="w-12 h-12 backdrop-blur-md bg-[#1e1e1e]/60 border border-[#ccc]/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg"
                    >
                      <Icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                  </div>

                  <div
                    className={`flex-1 backdrop-blur-md bg-[#1e1e1e]/50 border border-[#ccc]/30 rounded-2xl p-4 md:p-6 hover:shadow-xl transition-all duration-300 ${isEven ? '' : 'md:text-right'}`}
                  >
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-gradient-to-r from-[#4285f4]/20 via-[#34a853]/20 to-[#ea4335]/20 border border-[#ccc]/30 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">Venue Details</h3>
            <p className="text-gray-300 mb-2">KSR College of Engineering</p>
            <p className="text-gray-300 mb-6">Tiruchengode, Tamil Nadu</p>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden border-2 border-[#ccc]/30 shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.8734537982456!2d77.60194931479795!3d11.229841991983867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba907b2e67e77df%3A0x3e427a4e8f0e3e3f!2sKSR%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="KSR College of Engineering Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
