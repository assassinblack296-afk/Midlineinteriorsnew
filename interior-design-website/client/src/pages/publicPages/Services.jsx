import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ChefHat, 
  Shirt, 
  Sofa, 
  Bed, 
  UtensilsCrossed, 
  Bath, 
  Briefcase, 
  LayoutGrid,
  ArrowRight,
  CheckCircle,
  Palette,
  Ruler,
  Truck
} from 'lucide-react';
import { categories } from '../../utils/helpers';

const services = [
  {
    icon: ChefHat,
    title: 'Kitchen Design',
    description: 'Transform your kitchen into a culinary haven with our custom modular solutions. From contemporary to classic styles, we create functional and beautiful cooking spaces.',
    features: ['Modular Cabinets', 'Countertop Solutions', 'Storage Optimization', 'Smart Appliances Integration'],
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'
  },
  {
    icon: Shirt,
    title: 'Wardrobe Solutions',
    description: 'Custom wardrobe designs that maximize storage while adding elegance to your bedroom. Tailored to your space and organizational needs.',
    features: ['Walk-in Closets', 'Sliding Door Systems', 'Custom Organizers', 'Premium Finishes'],
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80'
  },
  {
    icon: Sofa,
    title: 'Living Room',
    description: 'Create inviting living spaces that reflect your personality. Our designs balance aesthetics with comfort for the perfect family gathering place.',
    features: ['Entertainment Units', 'Seating Arrangements', 'Lighting Design', 'Decor Solutions'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'
  },
  {
    icon: Bed,
    title: 'Bedroom Design',
    description: 'Design your perfect retreat with our bedroom solutions. We focus on creating peaceful environments that promote relaxation and rest.',
    features: ['Bed Designs', 'Nightstand Solutions', 'Ambient Lighting', 'Smart Storage'],
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80'
  },
  {
    icon: UtensilsCrossed,
    title: 'Dining Room',
    description: 'Elevate your dining experience with beautifully designed spaces. From intimate family dinners to grand entertaining, we have you covered.',
    features: ['Custom Dining Sets', 'Crockery Units', 'Bar Cabinets', 'Feature Walls'],
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'
  },
  {
    icon: Bath,
    title: 'Bathroom Design',
    description: 'Transform your bathroom into a spa-like sanctuary. Our designs combine luxury with practical functionality for the ultimate relaxation space.',
    features: ['Vanity Units', 'Shower Enclosures', 'Tile Solutions', 'Fixture Selection'],
    image: 'https://images.unsplash.com/photo-1620626012053-051013c30f40?w=800&q=80'
  },
];

const processSteps = [
  { icon: Palette, title: 'Concept Design', description: 'We begin with understanding your vision and creating initial design concepts.' },
  { icon: Ruler, title: 'Detailed Planning', description: 'Precise measurements and detailed 3D visualizations for your approval.' },
  { icon: CheckCircle, title: 'Execution', description: 'Expert craftsmen bring the designs to life with precision and care.' },
  { icon: Truck, title: 'Installation', description: 'Professional installation ensuring everything is perfect down to the last detail.' },
];

export default function Services() {
  useEffect(() => {
    document.title = 'Our Services | Luxe Interiors';
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-center mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-secondary-300 leading-relaxed">
              Comprehensive interior design solutions tailored to transform every 
              corner of your home or office into a masterpiece.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="flex flex-col md:flex-row gap-6 bg-secondary-50 rounded-2xl overflow-hidden hover:shadow-elegant transition-shadow">
                  <div className="md:w-2/5 aspect-video md:aspect-auto">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-secondary-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {service.features.slice(0, 2).map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-secondary-600">
                          <CheckCircle className="w-4 h-4 text-primary-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              How We Work
            </span>
            <h2 className="section-title mt-3">Our Process</h2>
            <p className="section-subtitle mt-4 mx-auto">
              A streamlined approach from concept to completion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 text-center h-full">
                  <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent-gold rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-secondary-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-secondary-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary-600 rounded-3xl p-8 md:p-16 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">
              Let us help you create the space of your dreams. Get in touch for a 
              free consultation and quote.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
            >
              Get Free Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
