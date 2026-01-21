import { Star } from 'lucide-react';

const items = [
  "Web Development", "UI/UX Design", "Web Design", "Logo Design",
  "Web Development", "UI/UX Design", "Web Design", "Logo Design",
];

const Marquee = () => {
  return (
    <div className="bg-black py-6 overflow-hidden border-y border-white/10 relative z-20">
      
      {/* Container for the sliding animation */}
      <div className="flex whitespace-nowrap animate-marquee">
        
        {/* We duplicate the list twice to ensure seamless looping */}
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-12">
                <span className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight font-outfit">
                  {item}
                </span>
                {/* The Star Icon Divider */}
                <Star className="text-white fill-white w-8 h-8" />
              </div>
            ))}
          </div>
        ))}
        
      </div>

      {/* Tailwind Config Instruction included in styles below if needed */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;