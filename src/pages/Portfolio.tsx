import { motion } from 'framer-motion';
import { useState } from 'react';
import { BarChart3, FileText, TrendingUp, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('all');

  const projects = [
    {
      id: 1,
      title: 'Healthcare Outcomes Study',
      category: 'data-analysis',
      description: 'Comprehensive statistical analysis of patient outcomes data for a major healthcare institution.',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['SPSS', 'Regression', 'Healthcare'],
    },
    {
      id: 2,
      title: 'PhD Dissertation Support',
      category: 'research-support',
      description: 'End-to-end research support for educational psychology dissertation including methodology and analysis.',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Mixed Methods', 'Education', 'Dissertation'],
    },
    {
      id: 3,
      title: 'Consumer Behavior Analysis',
      category: 'market-research',
      description: 'Market segmentation and consumer preference study for retail sector client.',
      image: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Surveys', 'Segmentation', 'Retail'],
    },
    {
      id: 4,
      title: 'Social Science Research',
      category: 'data-analysis',
      description: 'Qualitative and quantitative analysis for sociology research examining community dynamics.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Qualitative', 'NVivo', 'Sociology'],
    },
    {
      id: 5,
      title: 'Master\'s Thesis Guidance',
      category: 'research-support',
      description: 'Methodology development and statistical analysis for business administration thesis.',
      image: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Thesis', 'Business', 'ANOVA'],
    },
    {
      id: 6,
      title: 'Brand Perception Study',
      category: 'market-research',
      description: 'Comprehensive brand perception and positioning analysis using advanced analytics.',
      image: 'https://images.pexels.com/photos/7567486/pexels-photo-7567486.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Branding', 'Factor Analysis', 'Marketing'],
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'data-analysis', label: 'Data Analysis' },
    { id: 'research-support', label: 'Research Support' },
    { id: 'market-research', label: 'Market Research' },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  const caseStudies = [
    {
      title: 'Transforming Healthcare Research',
      client: 'Major University Hospital',
      challenge: 'Complex longitudinal data requiring advanced mixed-model analysis.',
      solution: 'Implemented hierarchical linear modeling to account for nested data structure.',
      result: 'Published in peer-reviewed journal with significant impact on clinical practice.',
      icon: BarChart3,
    },
    {
      title: 'Dissertation Excellence',
      client: 'PhD Candidate, Education',
      challenge: 'Student needed comprehensive support from proposal to final defense.',
      solution: 'Provided step-by-step guidance on methodology, analysis, and interpretation.',
      result: 'Dissertation approved with distinction and recommended for publication.',
      icon: FileText,
    },
    {
      title: 'Market Intelligence',
      client: 'E-commerce Startup',
      challenge: 'Understanding customer segments to optimize marketing strategy.',
      solution: 'Conducted cluster analysis and developed customer personas.',
      result: '40% improvement in marketing ROI and enhanced customer targeting.',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] clip-wave-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-white mb-6"
          >
            Portfolio & Case Studies
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Selected Research Projects & Analytics Success Stories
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
            className="mb-12"
          >
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    filter === category.id
                      ? 'bg-[var(--primary)] dark:bg-[var(--accent)] text-white shadow-lg'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {category.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <ExternalLink className="text-white" size={24} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[var(--primary)]/10 dark:bg-[var(--accent)]/10 text-[var(--primary)] dark:text-[var(--accent)] rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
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
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Case Studies</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              In-depth looks at how we've helped clients achieve research excellence
            </p>
          </motion.div>

          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-[var(--primary)] dark:bg-[var(--accent)] rounded-xl flex items-center justify-center">
                      <study.icon className="text-white" size={40} />
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {study.title}
                    </h3>
                    <p className="text-[var(--primary)] dark:text-[var(--accent)] font-semibold mb-6">
                      {study.client}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Challenge</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Solution</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {study.solution}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Result</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {study.result}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
