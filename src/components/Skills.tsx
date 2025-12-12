import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Database, Cloud, Code, Workflow, Shield, LineChart } from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

const Skills = ({ darkMode }: SkillsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Data Engineering',
      icon: Database,
      skills: [
        { name: 'ETL/ELT Pipelines', level: 95 },
        { name: 'Data Modeling', level: 90 },
        { name: 'Snowflake/Redshift', level: 92 },
        { name: 'BigQuery', level: 88 },
      ],
    },
    {
      title: 'Big Data & Streaming',
      icon: Workflow,
      skills: [
        { name: 'Apache Spark', level: 93 },
        { name: 'Kafka', level: 90 },
        { name: 'Apache Flink', level: 85 },
        { name: 'Databricks', level: 91 },
      ],
    },
    {
      title: 'Cloud Platforms',
      icon: Cloud,
      skills: [
        { name: 'AWS', level: 94 },
        { name: 'Azure', level: 88 },
        { name: 'GCP', level: 86 },
        { name: 'Terraform', level: 89 },
      ],
    },
    {
      title: 'Programming',
      icon: Code,
      skills: [
        { name: 'Python', level: 95 },
        { name: 'SQL', level: 97 },
        { name: 'Scala', level: 85 },
        { name: 'Bash/Shell', level: 88 },
      ],
    },
    {
      title: 'Data Governance',
      icon: Shield,
      skills: [
        { name: 'Data Quality', level: 90 },
        { name: 'HIPAA Compliance', level: 92 },
        { name: 'Security (PCI-DSS)', level: 88 },
        { name: 'Collibra/Alation', level: 85 },
      ],
    },
    {
      title: 'Analytics & BI',
      icon: LineChart,
      skills: [
        { name: 'Tableau', level: 87 },
        { name: 'Power BI', level: 85 },
        { name: 'Looker', level: 83 },
        { name: 'dbt', level: 91 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}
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
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-8"></div>
          <p
            className={`max-w-3xl mx-auto text-lg ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Comprehensive expertise across modern data engineering stack
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-slate-900' : 'bg-white'
                } shadow-lg`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-500/10 rounded-lg">
                    <Icon className="text-cyan-500" size={24} />
                  </div>
                  <h3
                    className={`text-xl font-bold ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span
                          className={`text-sm font-medium ${
                            darkMode ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          {skill.name}
                        </span>
                        <span className="text-sm text-cyan-500 font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        className={`h-2 rounded-full overflow-hidden ${
                          darkMode ? 'bg-slate-800' : 'bg-slate-200'
                        }`}
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1,
                            delay: categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: 'easeOut',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
