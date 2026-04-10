import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Search, Filter } from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../constants';
import { cn } from '../lib/utils';

export function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-4 md:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-black text-brand-red mb-4 uppercase">Our Catalog</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
            Browse our extensive range of high-quality electrical products. From cables to smart protection systems, we have everything you need.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full font-bold transition-all border-2",
                  activeCategory === cat 
                    ? "bg-brand-red border-brand-red text-white shadow-lg scale-105" 
                    : "bg-white border-gray-200 text-gray-500 hover:border-brand-mustard hover:text-brand-mustard"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-mustard outline-none font-medium shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all group border border-gray-100 flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {product.badge && (
                  <div className="absolute top-4 right-4 bg-brand-mustard text-brand-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    {product.badge}
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-brand-red px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  {product.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-brand-red transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed">{product.description}</p>
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Price</p>
                    <span className="text-2xl font-black text-brand-red">{product.price}</span>
                  </div>
                  <a 
                    href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=Hi Hit Electricals! I want to order ${product.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-mustard text-brand-dark px-6 py-3 rounded-2xl font-bold hover:bg-brand-red hover:text-white transition-all transform active:scale-95 flex items-center gap-2 shadow-lg"
                  >
                    <MessageCircle size={18} />
                    Order
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={40} />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-400">No products found matching your criteria</h3>
            <button 
              onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
              className="mt-6 text-brand-red font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
