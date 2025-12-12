import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Database, Zap, Brain } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects = ({ darkMode }: ProjectsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      title: 'Enterprise Data Lakehouse Modernization',
      description: 'Migrated 200+ legacy ETL workflows to dbt + Airflow on AWS Lakehouse. Reduced infrastructure cost by 30% and improved pipeline reliability by 60%.',
      icon: Database,
      tags: ['AWS', 'dbt', 'Airflow', 'Redshift', 'S3'],
      category: 'Data Engineering',
      results: ['30% cost reduction', '60% reliability boost', '1,000+ users enabled'],
    },
    {
      title: 'Real-Time Streaming Analytics',
      description: 'Built low-latency Kafka + Spark Streaming pipelines for real-time fraud detection across millions of financial transactions.',
      icon: Zap,
      tags: ['Kafka', 'Spark', 'Real-time', 'Streaming'],
      category: 'Streaming',
      results: ['15s to 3s latency', 'Real-time fraud detection', 'Mission-critical analytics'],
    },
    {
      title: 'ML Feature Store & AI Readiness',
      description: 'Built enterprise-wide feature store on Databricks Delta Lake, enabling scalable ML model training and deployment for healthcare analytics.',
      icon: Brain,
      tags: ['Databricks', 'ML', 'Delta Lake', 'HIPAA'],
      category: 'ML/AI',
      results: ['Scalable ML training', 'HIPAA compliant', 'Predictive analytics'],
    },
    {
      title: 'Healthcare Data Integration',
      description: 'Developed HIPAA-compliant ETL/ELT pipelines for clinical, claims, and patient data on Snowflake & Azure Synapse.',
      icon: Database,
      tags: ['Snowflake', 'Azure', 'HIPAA', 'Healthcare'],
      category: 'Data Engineering',
      results: ['HIPAA compliance', 'Clinical insights', 'Patient monitoring'],
    },
    {
      title: 'Cloud Migration & Optimization',
      description: 'Led migration from on-premise SQL Server to AWS Redshift, implementing modern data architecture patterns and cost optimization strategies.',
      icon: Database,
      tags: ['AWS', 'Redshift', 'Migration', 'SQL Server'],
      category: 'Cloud',
      results: ['40% cost savings', 'Cloud-native architecture', 'Improved performance'],
    },
    {
      title: 'Real-Time Patient Monitoring',
      description: 'Created Kafka + Spark pipelines reducing clinical alert latency by 50%, supporting real-time patient monitoring systems.',
      icon: Zap,
      tags: ['Kafka', 'Spark', 'Healthcare', 'Real-time'],
      category: 'Streaming',
      results: ['50% latency reduction', 'Better patient outcomes', 'Real-time alerts'],
    },
  ];

  const categories = ['All', 'Data Engineering', 'Streaming', 'ML/AI', 'Cloud'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section
      id="projects"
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
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-8"></div>
          <p
            className={`max-w-3xl mx-auto text-lg mb-8 ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Transformative data engineering projects delivering measurable business impact
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative rounded-xl overflow-hidden ${
                  darkMode ? 'bg-slate-800' : 'bg-slate-50'
                } shadow-lg hover:shadow-2xl transition-all duration-300`}
                whileHover={{ y: -10 }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-cyan-500/10 rounded-lg">
                      <Icon className="text-cyan-500" size={28} />
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 45 }}
                      className="text-cyan-500 cursor-pointer"
                    >
                      <ExternalLink size={20} />
                    </motion.div>
                  </div>

                  <h3
                    className={`text-xl font-bold mb-3 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`mb-4 leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <div className="text-xs font-semibold text-cyan-500 mb-2">
                      Key Results:
                    </div>
                    <ul className="space-y-1">
                      {project.results.map((result, i) => (
                        <li
                          key={i}
                          className={`text-sm flex items-center gap-2 ${
                            darkMode ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          darkMode
                            ? 'bg-slate-700 text-cyan-400'
                            : 'bg-white text-cyan-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
