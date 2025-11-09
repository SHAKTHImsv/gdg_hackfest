export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating shapes */}
      <div className="absolute top-[10%] left-[5%] w-16 h-16 border-4 border-[#4285f4]/30 rounded-lg rotate-12 animate-float" />
      <div className="absolute top-[20%] right-[10%] w-20 h-20 border-4 border-[#34a853]/30 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-[40%] left-[15%] w-12 h-12 bg-[#f9ab00]/15 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[60%] right-[20%] w-24 h-24 border-4 border-[#ea4335]/30 rotate-45 animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute bottom-[20%] left-[25%] w-14 h-14 border-4 border-[#4285f4]/30 rounded-full animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-[30%] right-[15%] w-18 h-18 bg-[#34a853]/15 rounded-lg rotate-12 animate-float" style={{ animationDelay: '5s' }} />

      {/* Small pulsing dots */}
      <div className="absolute top-[15%] left-[40%] w-3 h-3 bg-[#4285f4] rounded-full animate-pulse" />
      <div className="absolute top-[35%] right-[30%] w-2 h-2 bg-[#34a853] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-[55%] left-[45%] w-3 h-3 bg-[#f9ab00] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-[25%] right-[40%] w-2 h-2 bg-[#ea4335] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Floating SVG shapes */}
      <svg className="absolute top-[25%] right-[5%] w-32 h-32 opacity-20 animate-float" style={{ animationDelay: '2.5s' }} viewBox="0 0 100 100">
        <polygon points="50,10 90,90 10,90" fill="#4285f4" />
      </svg>

      <svg className="absolute bottom-[15%] left-[10%] w-28 h-28 opacity-20 animate-float" style={{ animationDelay: '3.5s' }} viewBox="0 0 100 100">
        <polygon points="50,10 90,35 75,75 25,75 10,35" fill="#34a853" />
      </svg>
    </div>
  );
}
