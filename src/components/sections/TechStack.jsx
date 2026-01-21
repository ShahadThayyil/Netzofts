const technologies = [
  "React", "Next.js", "Tailwind CSS", "Node.js", "TypeScript", 
  "MongoDB", "Framer Motion", "Figma", "AWS", "Python"
];

const TechStack = () => {
  return (
    <section className="py-20 bg-black border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <p className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Powered By Modern Technologies
        </p>
      </div>

      {/* Scrolling Marquee Container */}
      <div className="relative flex overflow-x-hidden group">
        
        {/* Gradient Masks to fade edges */}
        <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

        {/* Scrolling Content (Duplicated for seamless loop) */}
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
          {[...technologies, ...technologies].map((tech, index) => (
            <span 
              key={index} 
              className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-gray-800 hover:from-white hover:to-gray-400 transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;