import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Award, Users, Zap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About = ({ darkMode }: AboutProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const milestones = [
    {
      year: '2022 - Present',
      title: 'Lead Data Engineer',
      company: 'Etleap',
      description: 'Architected AWS lakehouse enabling 100+ TB/day ingestion, built real-time streaming pipelines with Kafka + Spark',
      icon: Zap,
    },
    {
      year: '2018 - 2022',
      title: 'Senior Data Engineer',
      company: 'RTS Labs',
      description: 'Built HIPAA-compliant ETL/ELT pipelines, delivered Snowflake & Azure Synapse lakehouse solutions',
      icon: Award,
    },
    {
      year: '2016 - 2018',
      title: 'Data Engineer',
      company: 'CareRev',
      description: 'Built Python + SQL ETL pipelines, designed optimized data models, automated reporting workflows',
      icon: Briefcase,
    },
  ];

  const highlights = [
    { number: '9+', label: 'Years Experience' },
    { number: '3', label: 'Cloud Platforms' },
    { number: '40%', label: 'Cost Reduction' },
    { number: '60%', label: 'Reliability Boost' },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            About Me
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-8"></div>
          <p
            className={`max-w-3xl mx-auto text-lg leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Senior Data Engineer with 9+ years of experience building scalable, cloud-native data ecosystems across fintech, healthcare, and SaaS domains. Expert in ETL/ELT pipelines, real-time streaming, and modern data architectures on AWS, Azure, and GCP.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 rounded-xl text-center ${
                darkMode ? 'bg-slate-800' : 'bg-slate-50'
              }`}
            >
              <motion.div
                className="text-4xl font-bold text-cyan-500 mb-2"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
              >
                {highlight.number}
              </motion.div>
              <div
                className={`text-sm ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {highlight.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className={`text-2xl font-bold mb-8 flex items-center gap-2 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            <Users className="text-cyan-500" />
            Career Journey
          </motion.h3>

          <div className="relative">
            <div
              className={`absolute left-8 top-0 bottom-0 w-0.5 ${
                darkMode ? 'bg-slate-700' : 'bg-slate-200'
              }`}
            ></div>

            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative pl-20 pb-12"
                >
                  <div
                    className={`absolute left-4 w-8 h-8 rounded-full flex items-center justify-center ${
                      darkMode ? 'bg-slate-800' : 'bg-white'
                    } border-2 border-cyan-500`}
                  >
                    <Icon size={16} className="text-cyan-500" />
                  </div>

                  <motion.div
                    className={`p-6 rounded-xl ${
                      darkMode ? 'bg-slate-800' : 'bg-slate-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-cyan-500 font-semibold mb-2">
                      {milestone.year}
                    </div>
                    <h4
                      className={`text-xl font-bold mb-1 ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {milestone.title}
                    </h4>
                    <div
                      className={`text-sm mb-3 ${
                        darkMode ? 'text-cyan-400' : 'text-cyan-600'
                      }`}
                    >
                      {milestone.company}
                    </div>
                    <p
                      className={`${
                        darkMode ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
