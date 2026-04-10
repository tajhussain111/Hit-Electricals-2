import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-red p-1.5 rounded-lg">
              <div className="bg-white p-0.5 rounded-sm">
                <img src="https://picsum.photos/seed/logo/100/100" alt="Logo" className="w-8 h-8 object-contain" />
              </div>
            </div>
            <span className="font-display font-extrabold text-xl tracking-tighter uppercase">
              Hit Electricals
            </span>
          </Link>
          <p className="text-gray-400 leading-relaxed">
            Your trusted partner for premium electrical products in Patna. Quality products, reliable service, and customer satisfaction since day one.
          </p>
          <div className="flex gap-4">
            <a href={COMPANY_INFO.social.facebook} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Facebook size={20} />
            </a>
            <a href={COMPANY_INFO.social.instagram} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Instagram size={20} />
            </a>
            <a href={COMPANY_INFO.social.tiktok} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6 border-b border-brand-mustard pb-2 inline-block">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-gray-400 hover:text-brand-mustard transition-colors">Home</Link></li>
            <li><Link to="/about" className="text-gray-400 hover:text-brand-mustard transition-colors">About Us</Link></li>
            <li><Link to="/products" className="text-gray-400 hover:text-brand-mustard transition-colors">Products</Link></li>
            <li><Link to="/gallery" className="text-gray-400 hover:text-brand-mustard transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="text-gray-400 hover:text-brand-mustard transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6 border-b border-brand-mustard pb-2 inline-block">Our Products</h4>
          <ul className="space-y-4">
            <li className="text-gray-400">Copper Cables</li>
            <li className="text-gray-400">Modular Switches</li>
            <li className="text-gray-400">MCBs & RCCBs</li>
            <li className="text-gray-400">Distribution Boards</li>
            <li className="text-gray-400">LED Lighting</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6 border-b border-brand-mustard pb-2 inline-block">Opening Hours</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex justify-between"><span>Monday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Tuesday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Wednesday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Thursday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Friday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Saturday</span> <span>12 PM – 12 AM</span></li>
            <li className="flex justify-between"><span>Sunday</span> <span>12 PM – 12 AM</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Hit Electricals. All rights reserved.</p>
      </div>
    </footer>
  );
}
