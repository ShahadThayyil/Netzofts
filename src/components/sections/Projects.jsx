import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Distrokings",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop", // Placeholder
  },
  {
    title: "Profitables",
    category: "Dashboard UI",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
  },
  {
    title: "Topserve Copiers",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2340&auto=format&fit=crop",
  },
  {
    title: "Labramart",
    category: "Branding & Web",
    image: "https://images.unsplash.com/photo-1555421689-4922d5463761?q=80&w=2070&auto=format&fit=crop",
  },
];

const Projects = () => {
  return (
    <section className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-purple-500 font-semibold tracking-wider uppercase text-sm">
              Our Projects
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
              Selected Works
            </h2>
          </div>
          <button className="hidden md:flex text-white border-b border-white/30 pb-1 hover:border-white transition-all">
            View all projects
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-video">
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-all z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating Button */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                  <ArrowUpRight className="text-white" size={24} />
                </div>
              </div>

              {/* Text Info */}
              <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400">{project.category}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Mobile Button */}
        <div className="mt-12 md:hidden text-center">
          <button className="text-white border-b border-white/30 pb-1">
            View all projects
          </button>
        </div>

      </div>
    </section>
  );
};

export default Projects;