import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Key, 
  TrendingUp, 
  Shield, 
  Calculator, 
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  Award
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Property Sales',
      description: 'Expert assistance in buying and selling residential and commercial properties with market insights and negotiation expertise.',
      features: ['Market Analysis', 'Property Valuation', 'Negotiation Support', 'Legal Assistance']
    },
    {
      icon: Key,
      title: 'Property Rentals',
      description: 'Comprehensive rental services for landlords and tenants, including property management and tenant screening.',
      features: ['Tenant Screening', 'Rent Collection', 'Property Maintenance', 'Legal Compliance']
    },
    {
      icon: TrendingUp,
      title: 'Investment Consulting',
      description: 'Strategic investment advice to help you build a profitable real estate portfolio with market analysis and ROI projections.',
      features: ['ROI Analysis', 'Market Trends', 'Portfolio Planning', 'Risk Assessment']
    },
    {
      icon: Shield,
      title: 'Property Management',
      description: 'Full-service property management including maintenance, tenant relations, and financial reporting.',
      features: ['24/7 Support', 'Maintenance Coordination', 'Financial Reporting', 'Tenant Relations']
    },
    {
      icon: Calculator,
      title: 'Property Valuation',
      description: 'Accurate property valuations using advanced market analysis and comparable sales data.',
      features: ['Market Comparison', 'Professional Appraisal', 'Detailed Reports', 'Investment Analysis']
    },
    {
      icon: Users,
      title: 'Consultation Services',
      description: 'Expert consultation for all your real estate needs, from first-time buyers to seasoned investors.',
      features: ['Personalized Advice', 'Market Education', 'Strategy Planning', 'Ongoing Support']
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Initial Consultation',
      description: 'We start with understanding your needs, budget, and preferences through a detailed consultation.'
    },
    {
      step: '02',
      title: 'Market Research',
      description: 'Our team conducts thorough market research to identify the best opportunities for you.'
    },
    {
      step: '03',
      title: 'Property Selection',
      description: 'We present carefully curated properties that match your criteria and investment goals.'
    },
    {
      step: '04',
      title: 'Negotiation & Closing',
      description: 'We handle negotiations and guide you through the closing process to ensure a smooth transaction.'
    }
  ];

  const testimonials = [
    {
      name: 'Jennifer Martinez',
      role: 'Property Investor',
      content: 'EstateHub helped me build a profitable rental portfolio. Their investment consulting service is exceptional.',
      rating: 5
    },
    {
      name: 'Robert Thompson',
      role: 'First-time Buyer',
      content: 'The team made my first home purchase stress-free. They guided me through every step of the process.',
      rating: 5
    },
    {
      name: 'Lisa Chen',
      role: 'Property Owner',
      content: 'Their property management service has been outstanding. My properties are well-maintained and profitable.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white py-20">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Comprehensive real estate solutions tailored to your needs
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional real estate services designed to exceed your expectations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to achieving your real estate goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-xl font-bold mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <ArrowRight className="h-6 w-6 text-blue-300 mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from satisfied clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-8"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your real estate needs and discover how we can help you achieve your goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Contact Us Today
              </a>
              <a
                href="/properties"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Browse Properties
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;