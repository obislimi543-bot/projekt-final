import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070f1a] border-t border-gray-800/50">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
                  <path d="M10 30V12h4v18h-4zm8 0V16h4v14h-4zm8 0V8h4v22h-4z" fill="white"/>
                  <circle cx="12" cy="33" r="2" fill="white"/>
                  <circle cx="20" cy="33" r="2" fill="white"/>
                  <circle cx="28" cy="33" r="2" fill="white"/>
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold text-white font-['Oswald'] tracking-wider">DEDIA COM</span>
                <span className="block text-xs text-orange-400 tracking-[0.2em] uppercase">Hydraulic Solutions</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted partner for hydraulic equipment and industrial solutions in Mitrovica, Kosovo. Quality, reliability, and expertise since 2010.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-['Oswald'] uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[ 'Home', 'Products', 'About Us', 'Gallery', 'Contact' ].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-orange-400 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold font-['Oswald'] uppercase tracking-wider mb-6">Products</h4>
            <ul className="space-y-3">
              {[ 'Hydraulic Pumps', 'Cylinders', 'Hoses & Fittings', 'Industrial Equipment', 'Custom Solutions' ].map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-orange-400 transition-colors" />
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold font-['Oswald'] uppercase tracking-wider mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Bulevard Mbretëresha Teuta, Mitrovicë, Kosovo</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-orange-400 flex-shrink-0" />
                <a href="tel:+383XXXXXXXX" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">+383 XX XXX XXX</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-orange-400 flex-shrink-0" />
                <a href="mailto:info@dediacom.com" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">info@dediacom.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Mon-Fri: 8AM-6PM<br />Sat: 9AM-2PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} Dedia Com. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Built with precision • Powered by expertise
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}