import { motion } from 'motion/react';
import { ShieldCheck, Users, Target, Award } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-4 md:px-8 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-block bg-brand-mustard/20 text-brand-red px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm">
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-brand-red leading-tight uppercase">
              Quality is our <span className="text-brand-mustard">Identity</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              Hit Electricals has been a cornerstone of the electrical supply industry in Patna for years. We started with a simple mission: to provide the most reliable electrical products that homes and businesses can trust.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Today, we are one of the leading distributors of fast-moving electrical goods in the region. Our commitment to excellence, transparent pricing, and customer-first approach has earned us the trust of thousands of customers, contractors, and builders.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <p className="text-4xl font-black text-brand-red mb-1">10+</p>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-black text-brand-red mb-1">5k+</p>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Happy Clients</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-mustard rounded-[60px] rotate-3 -z-10" />
            <img 
              src="https://picsum.photos/seed/about-hit/800/1000" 
              alt="About Hit Electricals" 
              className="w-full rounded-[48px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-black text-brand-red mb-4 uppercase">Our Core Values</h2>
            <div className="w-24 h-1.5 bg-brand-mustard mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "We believe in honest business practices and transparent pricing in every transaction." },
              { icon: Target, title: "Precision", desc: "Delivering the exact specifications and quality required for your electrical safety." },
              { icon: Users, title: "Community", desc: "Supporting the growth of Patna by providing reliable infrastructure components." },
              { icon: Award, title: "Excellence", desc: "Never settling for average. We only stock products that meet international standards." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all border border-gray-100 text-center"
              >
                <div className="w-20 h-20 bg-brand-red/5 rounded-[24px] flex items-center justify-center text-brand-red mx-auto mb-8">
                  <value.icon size={40} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Mission */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <h2 className="text-4xl md:text-6xl font-display font-black text-brand-red uppercase leading-tight">
            Empowering Patna with <span className="text-brand-mustard">Safe & Reliable</span> Energy Solutions
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our mission is to be the most reliable source for electrical products in Bihar. We understand that electrical safety is non-negotiable, which is why we meticulously vet every brand and product we carry. Whether you're a homeowner or a large-scale developer, we provide the same level of dedication and quality assurance.
          </p>
          <div className="pt-8">
            <p className="font-display font-black text-2xl text-brand-dark uppercase tracking-widest">— Hit Electricals Team</p>
          </div>
        </div>
      </section>
    </div>
  );
}
