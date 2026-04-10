import { motion } from 'motion/react';
import { MessageCircle, Phone, ShieldCheck, Zap, Headphones, Truck, ArrowRight, Star, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, TESTIMONIALS, GALLERY_IMAGES } from '../constants';
import { cn } from '../lib/utils';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function Home() {
  const bestPicks = PRODUCTS.slice(0, 3);
  const previewProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/electrical-hero/1920/1080" 
            alt="Electrical Hero" 
            className="w-full h-full object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-mustard font-display font-bold uppercase tracking-[0.2em] mb-4"
          >
            Premium Electrical Solutions
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-display font-extrabold mb-6 leading-tight"
          >
            Welcome to <span className="text-brand-mustard">Hit Electricals</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light"
          >
            Where Every Trust Counts! Your trusted partner for high-quality electrical products in Patna.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=Hi Hit Electricals! I want to order some electrical products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-mustard text-brand-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              Order Now
            </a>
            <a 
              href={`tel:${COMPANY_INFO.phone}`}
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Phone size={24} />
              Call Us
            </a>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-brand-mustard to-transparent" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-red mb-4">Why Choose Hit Electricals</h2>
            <div className="w-24 h-1.5 bg-brand-mustard mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "High Quality Products", desc: "We source only premium-grade electrical products from trusted manufacturers, ensuring safety and durability." },
              { icon: Zap, title: "Fast Moving Goods", desc: "Quick availability of all fast-moving electrical items. Never run out of stock with our efficient inventory." },
              { icon: Headphones, title: "Expert Guidance", desc: "Our experienced team provides professional advice on product selection and electrical solutions tailored to your needs." },
              { icon: Truck, title: "Quick Delivery", desc: "Fast and reliable delivery service across Patna. Get your electrical supplies delivered to your doorstep promptly." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-gray-50 border-l-4 border-brand-red hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-brand-mustard rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-gray-50 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-brand-mustard mb-2">
                <Zap size={20} fill="currentColor" />
                <span className="font-bold uppercase tracking-widest text-sm">Our Premium Products</span>
                <Zap size={20} fill="currentColor" />
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-red">Featured Collection</h2>
            </div>
            <a href="/products" className="bg-brand-red text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-brand-dark transition-colors">
              View All Products <ArrowRight size={20} />
            </a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {previewProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group border border-gray-100"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {product.badge && (
                    <div className="absolute top-4 right-4 bg-brand-mustard text-brand-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {product.badge}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-display font-bold mb-2 group-hover:text-brand-red transition-colors">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-brand-red">{product.price}</span>
                    <a 
                      href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=Hi Hit Electricals! I want to order ${product.name}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-brand-mustard text-brand-dark p-3 rounded-xl hover:bg-brand-red hover:text-white transition-all transform active:scale-95"
                    >
                      <MessageCircle size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals Section */}
      <section className="py-24 bg-brand-mustard/10 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#E1AD01 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-brand-red mb-2">
              <Zap size={24} fill="currentColor" />
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase italic">Limited Time Deals</h2>
              <Zap size={24} fill="currentColor" />
            </div>
            <p className="text-gray-600 font-medium italic">Copper Flexible Cables at Unbeatable Prices</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.filter(p => p.category === 'Cables').map((deal, i) => (
              <motion.div 
                key={deal.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-3xl shadow-xl border-2 border-brand-mustard/20 relative"
              >
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-sm rotate-12 shadow-lg">
                  22% OFF
                </div>
                <img src={deal.image} alt={deal.name} className="w-full aspect-square object-cover rounded-2xl mb-4" />
                <h4 className="font-bold text-lg mb-1">{deal.name}</h4>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-400 line-through text-sm">₹180/meter</span>
                  <span className="text-2xl font-black text-brand-red">{deal.price}</span>
                </div>
                <div className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                  <Zap size={12} className="text-brand-mustard" /> Ends in: <span className="font-bold text-brand-red">3 days</span>
                </div>
                <button className="w-full bg-brand-red text-white py-3 rounded-xl font-bold hover:bg-brand-dark transition-colors">
                  Grab Deal
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Picks */}
      <section className="py-24 bg-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display font-black text-brand-red mb-4 uppercase">Our Best Picks</h2>
            <p className="text-gray-500">Handpicked favorites loved by our customers</p>
          </div>
          
          <div className="space-y-24">
            {bestPicks.map((pick, i) => (
              <motion.div 
                key={pick.id}
                {...fadeIn}
                className={cn(
                  "flex flex-col lg:flex-row items-center gap-12",
                  i % 2 !== 0 && "lg:flex-row-reverse"
                )}
              >
                <div className="flex-1 relative">
                  <div className="absolute -inset-4 bg-brand-mustard/20 rounded-[40px] rotate-3 -z-10" />
                  <img 
                    src={pick.image} 
                    alt={pick.name} 
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-[32px] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                    <div className="flex gap-1 text-brand-mustard mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-xs font-bold text-gray-400">Trusted by 500+ Pros</p>
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <div className="inline-block bg-brand-mustard text-brand-dark px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                    Customer Favorite
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-red leading-tight">
                    {pick.name} Collection
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="flex text-brand-mustard">
                      {[...Array(4)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                      <Star size={20} className="text-gray-300" />
                    </div>
                    <span className="text-gray-500 font-medium">4.9/5.0 (128 reviews)</span>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Transform your home with our premium {pick.name.toLowerCase()} collection. These products combine elegant design with superior functionality, featuring fire-resistant materials and high-quality components for long-lasting performance. Perfect for modern homes that demand both style and safety.
                  </p>
                  <div className="flex items-center gap-8 pt-4">
                    <div>
                      <p className="text-gray-400 text-sm uppercase font-bold tracking-widest mb-1">Starting at</p>
                      <p className="text-3xl font-black text-brand-red">{pick.price}</p>
                    </div>
                    <a 
                      href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=I'm interested in the ${pick.name}.`}
                      className="bg-brand-mustard text-brand-dark px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-brand-red hover:text-white transition-all shadow-lg"
                    >
                      <MessageCircle size={24} />
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-gray-50 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-black text-brand-red mb-4 uppercase">Our Gallery</h2>
            <p className="text-gray-500">Explore our wide range of electrical products and installations</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div 
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "relative overflow-hidden rounded-3xl group cursor-pointer aspect-square",
                  i === 0 && "md:col-span-2 md:row-span-2 aspect-auto",
                  i === 5 && "md:col-span-2 aspect-video"
                )}
              >
                <img 
                  src={img.url} 
                  alt="Gallery" 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-white text-center p-4">
                    <p className="font-display font-bold text-xl">{img.category}</p>
                    <div className="w-10 h-1 bg-brand-mustard mx-auto mt-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-red text-white px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-mustard/10 rounded-full -ml-48 -mb-48 blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-black mb-4 uppercase">What Our Customers Say</h2>
            <p className="text-gray-300">Trusted by hundreds of customers in Patna</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.id}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-[32px] border border-white/10 relative"
              >
                <div className="flex gap-1 text-brand-mustard mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-8 text-gray-100 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-brand-mustard" />
                  <div>
                    <h4 className="font-bold text-lg">— {t.name}</h4>
                    <p className="text-sm text-gray-400">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk Orders / Catering Equivalent */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/industrial/1920/1080" 
            alt="Industrial" 
            className="w-full h-full object-cover brightness-[0.2]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-5xl md:text-7xl font-display font-black mb-8 uppercase leading-tight">Bulk Orders & Project Solutions</h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Looking for electrical supplies for your construction project, office, or commercial space? We provide customized solutions with competitive bulk pricing and dedicated support for B2B clients.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand-mustard" />
              <span className="font-bold">Wholesale Pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand-mustard" />
              <span className="font-bold">Project Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand-mustard" />
              <span className="font-bold">Timely Delivery</span>
            </div>
          </div>
          <a 
            href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=Hi! I'm looking for a bulk quote for my project.`}
            className="inline-flex items-center gap-3 bg-transparent border-2 border-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-brand-dark transition-all transform hover:scale-105"
          >
            <Mail size={24} />
            Request Custom Quote
          </a>
        </div>
      </section>

      {/* Map & Contact */}
      <section className="py-24 bg-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-black text-brand-red mb-4 uppercase">Visit Us</h2>
            <p className="text-gray-500">Come visit our store in Alamgunj, Patna</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="rounded-[40px] overflow-hidden shadow-2xl h-[500px] border-8 border-brand-mustard/10">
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
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: MapPin, title: "Address", content: COMPANY_INFO.location },
                { icon: Phone, title: "Phone", content: COMPANY_INFO.phone },
                { icon: Mail, title: "Email", content: COMPANY_INFO.email },
                { icon: Zap, title: "Hours", content: COMPANY_INFO.hours }
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 hover:border-brand-mustard transition-colors">
                  <div className="w-12 h-12 bg-brand-mustard rounded-2xl flex items-center justify-center text-white mb-6">
                    <item.icon size={24} />
                  </div>
                  <h4 className="font-display font-bold text-xl mb-2">{item.title}</h4>
                  <p className="text-gray-600 font-medium">{item.content}</p>
                </div>
              ))}
              
              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-4 mt-4">
                <a href={`tel:${COMPANY_INFO.phone}`} className="flex-1 bg-brand-red text-white py-5 rounded-2xl font-bold text-center hover:bg-brand-dark transition-colors flex items-center justify-center gap-2">
                  <Phone size={20} /> Call Now
                </a>
                <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`} className="flex-1 bg-green-500 text-white py-5 rounded-2xl font-bold text-center hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={20} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-50 border-y border-gray-200 px-4 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-display font-black text-brand-red mb-2">Stay Updated</h2>
            <p className="text-gray-500 font-medium">Get exclusive deals and new product alerts</p>
          </div>
          <div className="flex-1 w-full">
            <form className="flex gap-2 p-2 bg-white rounded-2xl shadow-lg border border-gray-100">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 outline-none font-medium"
              />
              <button className="bg-brand-mustard text-brand-dark px-8 py-3 rounded-xl font-bold hover:bg-brand-red hover:text-white transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
