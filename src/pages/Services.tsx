import { motion } from 'framer-motion';
import { BarChart3, FileText, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface ServicesProps {
  onNavigate: (path: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const [expandedService, setExpandedService] = useState<number | null>(0);

  const services = [
    {
      icon: BarChart3,
      title: 'Data Analysis',
      shortDesc: 'Quantitative & qualitative analysis, support for dissertation/data chapters',
      fullDesc: 'Our comprehensive data analysis services include advanced statistical methods, both quantitative and qualitative approaches, and specialized support for dissertation and thesis data chapters. We employ industry-standard tools and methodologies to ensure rigorous, reproducible results.',
      features: [
        'Descriptive and inferential statistics',
        'Regression analysis (linear, logistic, multiple)',
        'Factor analysis and PCA',
        'ANOVA, MANOVA, and mixed-model analysis',
        'Qualitative coding and thematic analysis',
        'Data visualization and interpretation',
        'SPSS, R, Python, and Stata support',
      ],
    },
    {
      icon: FileText,
      title: 'Research Support',
      shortDesc: 'Thesis/dissertation assistance, proposal & analysis chapter guidance',
      fullDesc: 'We provide end-to-end research support for graduate students and academic researchers. From proposal development to final analysis chapters, our team ensures methodological rigor and clarity in your research journey.',
      features: [
        'Research proposal development',
        'Literature review assistance',
        'Methodology chapter guidance',
        'Data collection planning',
        'Analysis chapter writing support',
        'Results interpretation and discussion',
        'Academic writing and formatting',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Market Research & Analytics',
      shortDesc: 'Remote-friendly research, academic-focused analytics',
      fullDesc: 'Our market research and analytics services combine academic rigor with practical insights. We conduct remote-friendly research that delivers actionable intelligence for organizations and academic institutions.',
      features: [
        'Market segmentation analysis',
        'Consumer behavior research',
        'Competitive analysis',
        'Survey design and administration',
        'Focus group facilitation',
        'Trend analysis and forecasting',
        'Custom analytics dashboards',
      ],
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We discuss your research needs, goals, and timeline in a detailed consultation.',
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Develop a customized plan with clear milestones and deliverables.',
    },
    {
      step: '03',
      title: 'Execution',
      description: 'Our experts conduct analysis and provide regular progress updates.',
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Receive comprehensive results with detailed documentation and support.',
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] clip-diagonal-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Expertise Across Data Analysis, Research Support, and Market Analytics
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-[var(--secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Service Details</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your research needs
            </p>
          </motion.div>

          <div className="space-y-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg"
              >
                <button
                  onClick={() => setExpandedService(expandedService === index ? null : index)}
                  className="w-full p-8 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[var(--primary)] dark:bg-[var(--accent)] rounded-xl flex items-center justify-center flex-shrink-0">
                      <service.icon className="text-white" size={32} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">{service.shortDesc}</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedService === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[var(--primary)] dark:text-[var(--accent)]"
                  >
                    <ArrowRight className="transform rotate-90" size={24} />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: expandedService === index ? 'auto' : 0,
                    opacity: expandedService === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-8">
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                      {service.fullDesc}
                    </p>
                    <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
                        What We Offer:
                      </h4>
                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle className="text-[var(--primary)] dark:text-[var(--accent)] flex-shrink-0 mt-0.5" size={20} />
                            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Process</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A streamlined workflow designed for your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg h-full">
                  <div className="text-6xl font-bold text-[var(--primary)]/20 dark:text-[var(--accent)]/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-[var(--primary)] dark:text-[var(--accent)]">
                    <ArrowRight size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-[var(--primary)] dark:bg-[var(--accent)] clip-wave-top overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white mb-6"
          >
            Let DSK Statistical Consult elevate your research workflow
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 mb-8 leading-relaxed"
          >
            Get in touch to discuss how we can support your research goals
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('/contact')}
            className="px-8 py-4 bg-white text-[var(--primary)] dark:text-[var(--accent)] rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            Work With Us
          </motion.button>
        </div>
      </section>
    </div>
  );
}
