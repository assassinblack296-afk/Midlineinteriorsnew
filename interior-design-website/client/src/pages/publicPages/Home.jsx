import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Home, 
  Palette, 
  Ruler, 
  CheckCircle,
  Award,
  Users,
  Clock,
  Star,
  Phone,
  ChevronRight,
  Play
} from 'lucide-react';
import { useFeaturedProducts } from '../../hooks/useProducts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { categories, getCategoryColor } from '../../utils/helpers';

const AnimatedSection = ({ children, className, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const stats = [
  { value: '22+', label: 'Years Experience', icon: Clock },
  { value: '5000+', label: 'Projects Completed', icon: Home },
  { value: '98%', label: 'Client Satisfaction', icon: Star },
  { value: '150+', label: 'Design Awards', icon: Award },
];

const features = [
  {
    icon: Ruler,
    title: 'Custom Design',
    description: 'Tailored interior solutions designed specifically for your space and lifestyle.'
  },
  {
    icon: Palette,
    title: 'Premium Materials',
    description: 'High-quality materials sourced from trusted suppliers worldwide.'
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Rigorous quality checks at every stage of the project.'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Skilled designers and craftsmen with years of experience.'
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We discuss your vision, requirements, and budget to understand your needs.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Our designers create detailed 3D visualizations and plans for your approval.'
  },
  {
    number: '03',
    title: 'Production',
    description: 'All products are manufactured in our state-of-the-art facility.'
  },
  {
    number: '04',
    title: 'Installation',
    description: 'Professional team ensures perfect installation and finishing touches.'
  },
];

export default function Home() {
  const { data: featuredProducts, isLoading } = useFeaturedProducts(6);

  useEffect(() => {
    document.title = 'Luxe Interiors | Premium Interior Design';
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
            alt="Luxury Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="container-custom relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
              <Star className="w-4 h-4 mr-2 text-accent-gold" />
              Award-Winning Design Studio
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Transform Your Space Into
              <span className="block text-accent-gold">Art</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-xl">
              We create stunning, functional interiors that reflect your unique style. 
              From concept to completion, we bring your dream home to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 group"
              >
                Explore Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/30"
              >
                <Phone className="mr-2 w-5 h-5" />
                Get Free Quote
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-12 border-t border-white/20">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="text-center sm:text-left"
                >
                  <div className="text-3xl md:text-4xl font-serif font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="section-title mt-3">Our Services</h2>
            <p className="section-subtitle mt-4 mx-auto">
              Comprehensive interior design solutions tailored to transform every corner of your space
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.slice(0, 4).map((category, index) => (
              <AnimatedSection key={category.id} delay={index * 0.1}>
                <Link
                  to={`/products?category=${category.id}`}
                  className="group block h-full"
                >
                  <div className="h-full bg-secondary-50 rounded-2xl p-8 transition-all duration-300 hover:bg-white hover:shadow-elegant group-hover:-translate-y-2">
                    <div className="w-14 h-14 bg-white rounded-xl shadow-soft flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                      <Home className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-secondary-900 mb-3">
                      {category.name}
                    </h3>
                    <p className="text-secondary-600 text-sm mb-4">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center text-primary-600 font-medium text-sm group-hover:translate-x-2 transition-transform">
                      View Projects
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-secondary-50">
        <div className="container-custom">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Portfolio
              </span>
              <h2 className="section-title mt-3">Featured Projects</h2>
              <p className="section-subtitle mt-4">
                Explore our latest interior design projects
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center mt-6 md:mt-0 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
            >
              View All Projects
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </AnimatedSection>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : featuredProducts?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <AnimatedSection key={product._id} delay={index * 0.1}>
                  <Link to={`/products/${product._id}`} className="group block">
                    <div className="card bg-white rounded-2xl overflow-hidden">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)}`}>
                          {product.category}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-serif font-semibold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-secondary-600 text-sm line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-secondary-500">No featured projects available</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="section-title mt-3">
                Creating Beautiful Spaces Since 2002
              </h2>
              <p className="text-secondary-600 text-lg leading-relaxed mb-8">
                With over two decades of experience, we have mastered the art of transforming 
                ordinary spaces into extraordinary living environments. Our commitment to 
                quality and customer satisfaction has made us a trusted name in interior design.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={feature.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary-900 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-secondary-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
                    alt="Interior Design"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-elegant p-6 max-w-xs">
                  <div className="flex items-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                    ))}
                  </div>
                  <p className="text-secondary-700 italic mb-3">
                    "Exceptional service and stunning results. Highly recommended!"
                  </p>
                  <p className="text-sm font-semibold text-secondary-900">- Sarah Johnson</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-primary-900 text-white">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-3 text-white">
              Our Design Process
            </h2>
            <p className="text-primary-200 text-lg mt-4">
              A streamlined approach to bring your vision to life
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 0.15}>
                <div className="relative text-center">
                  <div className="w-20 h-20 mx-auto bg-white/10 backdrop-blur rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl font-serif font-bold text-accent-gold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold mb-3">{step.title}</h3>
                  <p className="text-primary-200 text-sm leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Connector Line */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/30 to-transparent" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary-50">
        <div className="container-custom">
          <AnimatedSection className="relative bg-primary-600 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>
            
            <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
                Ready to Transform Your Space?
              </h2>
              <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">
                Get in touch with our design experts for a free consultation. 
                Let us bring your dream home to life.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Book Consultation
                </Link>
                <a
                  href="tel:+919497476666"
                  className="inline-flex items-center px-8 py-4 bg-primary-700 text-white font-semibold rounded-lg hover:bg-primary-800 transition-colors border border-primary-500"
                >
                  Call Us Now
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
