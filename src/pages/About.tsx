import { motion } from 'framer-motion';
import { Target, Users, Award, Lightbulb, Heart, TrendingUp } from 'lucide-react';

export default function About() {
  const team = [
    {
      name: 'Dr. David Kingston',
      role: 'Lead Statistician',
      bio: 'PhD in Statistics with 15+ years of experience in academic research support.',
    },
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Research Director',
      bio: 'Expert in qualitative and quantitative research methodologies.',
    },
    {
      name: 'Prof. James Anderson',
      role: 'Senior Analyst',
      bio: 'Specialized in market research and advanced data analytics.',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'We deliver accurate, reliable statistical analysis and research support.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Ethical practices and transparency guide every project we undertake.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Cutting-edge methodologies and tools to solve complex research challenges.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with clients to understand and meet their unique needs.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to the highest standards of quality in every deliverable.',
    },
    {
      icon: TrendingUp,
      title: 'Growth',
      description: 'Helping researchers and organizations achieve their full potential.',
    },
  ];

  const timeline = [
    {
      year: '2015',
      title: 'Founded',
      description: 'DSK Statistical Consult established to provide expert research support.',
    },
    {
      year: '2017',
      title: 'Expansion',
      description: 'Expanded services to include market research and analytics.',
    },
    {
      year: '2019',
      title: 'Recognition',
      description: 'Recognized as a leading provider of academic research support.',
    },
    {
      year: '2021',
      title: 'Global Reach',
      description: 'Served clients across 20+ countries with remote-friendly solutions.',
    },
    {
      year: '2023',
      title: 'Innovation',
      description: 'Integrated advanced AI-assisted analytics into our service offerings.',
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-white dark:bg-[var(--secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">About Us</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              DSK Statistical Consult Ltd. provides expert research support, data analysis, and market analytics to researchers, academics, and organizations worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 lg:p-12 shadow-xl"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                Founded with a mission to bridge the gap between complex statistical analysis and academic excellence, DSK Statistical Consult has grown into a trusted partner for researchers across the globe.
              </p>
              <p>
                Our team of experienced statisticians and research consultants brings decades of combined expertise in quantitative and qualitative research methodologies, helping students, professors, and institutions achieve their research goals.
              </p>
              <p>
                We believe in adding value to research through meticulous data analysis, comprehensive research support, and innovative market research solutions—all delivered with the highest standards of academic integrity.
              </p>
            </div>
          </motion.div>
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
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Journey</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Milestones that shaped our commitment to research excellence
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[var(--primary)] dark:bg-[var(--accent)]"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 text-right' : 'md:pl-12'}`}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <div className="text-[var(--primary)] dark:text-[var(--accent)] font-bold text-2xl mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-[var(--primary)] dark:bg-[var(--accent)] rounded-full border-4 border-white dark:border-gray-900"></div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Meet Our Team</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Expert researchers and statisticians dedicated to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                <p className="text-[var(--primary)] dark:text-[var(--accent)] font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{member.bio}</p>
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
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Values & Approach</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-[var(--primary)] dark:bg-[var(--accent)] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
