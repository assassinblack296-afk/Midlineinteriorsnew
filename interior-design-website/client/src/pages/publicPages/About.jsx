import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Target, Heart, Shield } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'We pour our heart into every project, treating each space as if it were our own.'
  },
  {
    icon: Target,
    title: 'Precision',
    description: 'Meticulous attention to detail ensures every element is perfectly placed.'
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Honest communication and transparent pricing throughout your journey.'
  },
];

const team = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder & Creative Director',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'With 25+ years in interior design, Rajesh leads our creative vision.'
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Award-winning designer specializing in contemporary luxury interiors.'
  },
  {
    name: 'Arun Patel',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Ensures every project is delivered on time and exceeds expectations.'
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us | Luxe Interiors';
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
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              About Luxe Interiors
            </h1>
            <p className="text-xl text-secondary-300 leading-relaxed">
              We are a team of passionate designers dedicated to creating beautiful, 
              functional spaces that inspire and delight.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="section-title mt-3">Two Decades of Design Excellence</h2>
              <div className="space-y-4 text-secondary-600 leading-relaxed mt-6">
                <p>
                  Founded in 2002, Luxe Interiors began with a simple mission: to transform 
                  ordinary spaces into extraordinary living environments. What started as a 
                  small design studio has grown into one of the region's most respected 
                  interior design firms.
                </p>
                <p>
                  Over the years, we have completed over 5,000 projects, ranging from compact 
                  apartments to sprawling villas. Our team of 50+ professionals brings together 
                  diverse expertise in design, architecture, and project management.
                </p>
                <p>
                  We believe that great design should be both beautiful and functional. Every 
                  project we undertake is guided by this philosophy, ensuring that our clients 
                  receive spaces that not only look stunning but also enhance their daily lives.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="Our Design Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary-600 text-white rounded-2xl p-8 shadow-elegant">
                <div className="text-4xl font-serif font-bold">22+</div>
                <div className="text-primary-100">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              What Drives Us
            </span>
            <h2 className="section-title mt-3">Our Core Values</h2>
            <p className="section-subtitle mt-4 mx-auto">
              These principles guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-shadow"
              >
                <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-secondary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '5000+', label: 'Projects Completed' },
              { value: '50+', label: 'Team Members' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '150+', label: 'Awards Won' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-accent-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="section-title mt-3">Meet the Experts</h2>
            <p className="section-subtitle mt-4 mx-auto">
              Talented professionals dedicated to bringing your vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-secondary-900">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                <p className="text-secondary-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
