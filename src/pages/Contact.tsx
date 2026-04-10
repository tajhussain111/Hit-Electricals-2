import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export function Contact() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-black text-brand-red mb-4 uppercase">Get In Touch</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
            Have a question or need a quote? Reach out to us via any of the channels below. We're here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-50 p-8 rounded-[32px] border border-gray-100"
            >
              <div className="w-14 h-14 bg-brand-red rounded-2xl flex items-center justify-center text-white mb-6">
                <MapPin size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Our Location</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{COMPANY_INFO.location}</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-50 p-8 rounded-[32px] border border-gray-100"
            >
              <div className="w-14 h-14 bg-brand-mustard rounded-2xl flex items-center justify-center text-brand-dark mb-6">
                <Phone size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Call or WhatsApp</h3>
              <p className="text-gray-600 font-medium mb-1">{COMPANY_INFO.phone}</p>
              <p className="text-gray-400 text-sm">Available for calls 12 PM - 12 AM</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-50 p-8 rounded-[32px] border border-gray-100"
            >
              <div className="w-14 h-14 bg-brand-dark rounded-2xl flex items-center justify-center text-white mb-6">
                <Mail size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Email Us</h3>
              <p className="text-gray-600 font-medium">{COMPANY_INFO.email}</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-50 p-8 rounded-[32px] border border-gray-100"
            >
              <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center text-white mb-6">
                <Clock size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Business Hours</h3>
              <p className="text-gray-600 font-medium">{COMPANY_INFO.hours}</p>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 md:p-12 rounded-[48px] shadow-2xl border border-gray-100"
            >
              <h2 className="text-3xl font-display font-bold mb-8">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-mustard focus:bg-white outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-mustard focus:bg-white outline-none transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-mustard focus:bg-white outline-none transition-all font-medium appearance-none">
                    <option>General Inquiry</option>
                    <option>Product Quote</option>
                    <option>Bulk Order</option>
                    <option>Support</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400 ml-2">Message</label>
                  <textarea 
                    rows={6} 
                    placeholder="How can we help you?" 
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-mustard focus:bg-white outline-none transition-all font-medium resize-none"
                  />
                </div>
                <button className="w-full bg-brand-red text-white py-5 rounded-2xl font-bold text-xl hover:bg-brand-dark transition-all flex items-center justify-center gap-3 shadow-xl transform active:scale-[0.98]">
                  <Send size={24} />
                  Send Message
                </button>
              </form>
              
              <div className="mt-12 pt-12 border-t border-gray-100 text-center">
                <p className="text-gray-400 font-medium mb-6">Or connect instantly via</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`}
                    className="bg-green-500 text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition-all shadow-lg"
                  >
                    <MessageCircle size={24} />
                    WhatsApp
                  </a>
                  <a 
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="bg-brand-mustard text-brand-dark px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white hover:shadow-xl transition-all shadow-lg"
                  >
                    <Phone size={24} />
                    Call Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-24 rounded-[48px] overflow-hidden shadow-2xl h-[600px] border-8 border-brand-mustard/10">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14391.123456789!2d85.18!3d25.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58!2sAlamganj%2C%20Patna%2C%20Bihar%20800007!5e0!3m2!1sen!2sin!4v1234567890" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
