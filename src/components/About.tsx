import { motion } from 'framer-motion';
import { CheckCircle2, Target, Eye } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#0d1f35] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 industrial-grid opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/gallery-1.jpg"
                alt="Dedia Com workshop and equipment"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/60 to-transparent" />
            </div>
            
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -right-4 lg:-right-8 bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl shadow-2xl shadow-orange-500/30"
            >
              <div className="text-4xl font-bold text-white font-['Oswald']">15+</div>
              <div className="text-white/90 text-sm font-medium">Years of Excellence</div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-orange-500/30 rounded-2xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-[0.3em] mb-4">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Your Trusted Partner in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Hydraulic Solutions
              </span>
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              <strong className="text-white">Dedia Com</strong> is a trusted supplier of hydraulic equipment in Mitrovica, Kosovo, providing reliable solutions for industrial and mechanical needs.
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-8">
              The company focuses on quality, durability, and customer satisfaction. With over 15 years of experience in the industry, we have built a reputation for delivering premium products and exceptional service to businesses across the region.
            </p>

            {/* Key Points */}
            <div className="space-y-4 mb-8">
              {[ 
                'Premium quality hydraulic components',
                'Expert technical consultation & support',
                'Competitive pricing for businesses',
                'Fast delivery across Kosovo',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-orange-400 flex-shrink-0" />
                  <span className="text-gray-300">{point}</span>
                </div>
              ))}
            </div>

            {/* Mission/Vision Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <Target size={24} className="text-orange-400 mb-2" />
                <h4 className="font-bold text-white text-sm mb-1">Our Mission</h4>
                <p className="text-gray-400 text-xs">Deliver excellence in every product and service.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <Eye size={24} className="text-orange-400 mb-2" />
                <h4 className="font-bold text-white text-sm mb-1">Our Vision</h4>
                <p className="text-gray-400 text-xs">Be the leading hydraulic partner in the Balkans.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}