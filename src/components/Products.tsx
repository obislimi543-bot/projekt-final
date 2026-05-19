import { motion } from 'framer-motion';
import { ArrowRight, Wrench, Cog, Pipette, Factory } from 'lucide-react';

const products = [
  {
    icon: Cog,
    title: 'Hydraulic Pumps',
    description: 'High-performance gear, piston, and vane pumps for industrial applications. Available in various pressure ratings and flow capacities.',
    image: '/images/pumps.jpg',
    specs: ['Gear Pumps', 'Piston Pumps', 'Vane Pumps'],
  },
  {
    icon: Wrench,
    title: 'Cylinders',
    description: 'Precision-engineered hydraulic cylinders built for durability. Standard and custom configurations available for any application.',
    image: '/images/cylinders.jpg',
    specs: ['Single Acting', 'Double Acting', 'Telescopic'],
  },
  {
    icon: Pipette,
    title: 'Hoses & Fittings',
    description: 'Complete range of hydraulic hoses, fittings, and adapters. High-pressure rated with superior flexibility and longevity.',
    image: '/images/hoses.jpg',
    specs: ['SAE Hoses', 'Metric Fittings', 'Adapters'],
  },
  {
    icon: Factory,
    title: 'Industrial Equipment',
    description: 'Comprehensive selection of power units, valves, filters, and accessories. Complete system solutions for your facility.',
    image: '/images/industrial.jpg',
    specs: ['Power Units', 'Control Valves', 'Accessories'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

export default function Products() {
  return (
    <section id="products" className="relative py-24 lg:py-32 bg-[#0d1f35] industrial-grid">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-[0.3em] mb-4">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Products & Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Comprehensive hydraulic solutions designed for maximum performance and reliability in demanding industrial environments.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mt-8 rounded-full" />
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-gradient-to-br from-[#152238] to-[#0f1c2e] rounded-2xl overflow-hidden border border-gray-800/50 hover:border-orange-500/30 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-orange-500/10"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152238] via-transparent to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <product.icon size={28} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors font-['Oswold']">
                  {product.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {product.description}
                </p>
                
                {/* Specs Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 uppercase tracking-wider"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-orange-400 font-semibold group/link hover:text-orange-300 transition-colors"
                >
                  Request Quote
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}