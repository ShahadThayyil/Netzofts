import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Code, Video, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: "01",
    title: "Designing",
    description: "We make your logo communicate with your customers more than words ever could.",
    icon: <Monitor size={28} />,
    link: "/services"
  },
  {
    id: "02",
    title: "Development",
    description: "We are dedicated to unlocking your business potential through precision development.",
    icon: <Code size={28} />,
    link: "/services"
  },
  {
    id: "03",
    title: "Video Editing",
    description: "High-quality video production and editing to tell your brand's story effectively.",
    icon: <Video size={28} />,
    link: "/services"
  },
  {
    id: "04",
    title: "SEO & Marketing",
    description: "We specialize in crafting marketing solutions that propel your brand to new heights.",
    icon: <TrendingUp size={28} />,
    link: "/services"
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-black text-white relative px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm block mb-3">
              Our Services
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Making Your Ideas Happen
            </h2>
            <p className="text-gray-400 text-lg">
              Our clients include companies, brands, startups, and content creators. 
              We consistently strive to provide the best possible service.
            </p>
          </div>
          
          <Link 
            to="/services" 
            className="hidden md:flex items-center gap-2 border-b border-white/30 pb-1 hover:border-white transition-colors"
          >
            Know More <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-white/20 hover:bg-zinc-900/80 transition-all duration-300 flex flex-col justify-between h-[320px]"
            >
              {/* Top: Icon & Number */}
              <div className="flex justify-between items-start mb-6">
                <span className="text-4xl font-bold text-white/10 group-hover:text-blue-500/20 transition-colors">
                  {service.id}
                </span>
                <div className="bg-white/5 p-3 rounded-full text-white group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Bottom: Text Content */}
              <div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Arrow Button */}
                <Link to={service.link} className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                  Read More
                  <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Mobile 'Know More' Button */}
        <div className="mt-8 md:hidden flex justify-center">
          <Link 
            to="/services" 
            className="flex items-center gap-2 border-b border-white/30 pb-1"
          >
            Know More <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Services;