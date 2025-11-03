import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--secondary)] dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">DSK Statistical Consult Ltd.</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Adding value to research through expert data analysis, research support, and market analytics.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Get In Touch</h4>
            <div className="space-y-3">
              <a href="mailto:info@dskstatistical.com" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm">
                <Mail size={16} />
                info@dskstatistical.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm">
                <Phone size={16} />
                +1 (234) 567-890
              </a>
              <div className="flex gap-4 pt-2">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} DSK Statistical Consult Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
