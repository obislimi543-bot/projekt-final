import { motion } from 'framer-motion';
import { Award, Clock, HeadphonesIcon, ShieldCheck, TrendingUp, Users } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'High-Quality Equipment',
    description: 'We source only the finest hydraulic components from trusted manufacturers worldwide.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Service',
    description: 'Consistent, dependable service you can count on for every project and deadline.',
  },
  {
    icon: TrendingUp,
    title: 'Industry Expertise',
    description: 'Deep knowledge of hydraulic systems backed by years of hands-on experience.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Fast Support',
    description: 'Responsive technical support when you need it. We\'re here to help you succeed.',
  },
  {
    icon: Clock,
    title: 'Quick Delivery',
    description: 'Efficient logistics ensuring your equipment arrives on time, every time.',
  },
  {
    icon: Users,
    title: 'Client Focused',
    description: 'Your success is our priority. We build lasting partnerships based on trust.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#0a1628] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-[0.3em] mb-4">Our Advantages</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Why Choose Dedia Com?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            We combine quality products with exceptional service to deliver unmatched value for our clients.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mt-8 rounded-full" />
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 bg-gradient-to-br from-[#111d33] to-[#0d1829] rounded-2xl border border-gray-800/50 hover:border-orange-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-orange-500/5"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-orange-500/20 group-hover:to-orange-600/20 transition-all duration-300">
                <item.icon size={32} className="text-orange-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 font-['Oswald'] tracking-wide">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>

              {/* Hover Line */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-orange-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}