import { ArrowRight, Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section: CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Let's work together
            </h2>
            <p className="text-gray-400 text-lg">
              Don't settle for average. Contact us today to see how our custom software 
              and marketing solutions can elevate your business.
            </p>
          </div>
          <Link 
            to="/contact"
            className="group px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-all whitespace-nowrap"
          >
            Schedule Call
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Middle Section: Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16 pb-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="text-2xl font-bold block mb-4">
              <span className="text-blue-500">Net</span>zofts.
            </Link>
            <p className="text-gray-500 text-sm">
              Your strategic partner for digital excellence.
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="font-bold mb-6">SITEMAP</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold mb-6">SOCIAL</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Linkedin size={18} /> LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Twitter size={18} /> X (Twitter)</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Instagram size={18} /> Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Facebook size={18} /> Facebook</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-6">NEWSLETTER</h4>
            <p className="text-gray-400 text-sm mb-4">Sign up for our latest updates</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="email address" 
                className="bg-zinc-900 border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2026 Netzofts. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;