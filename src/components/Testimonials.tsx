import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialsProps {
  darkMode: boolean;
}

const Testimonials = ({ darkMode }: TestimonialsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'VP of Engineering',
      company: 'TechCorp',
      content: 'Saify is an exceptional data engineer who transformed our entire data infrastructure. His expertise in AWS and real-time streaming enabled us to process 100+ TB daily with incredible reliability.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Michael Chen',
      role: 'Chief Data Officer',
      company: 'HealthTech Solutions',
      content: 'Working with Saify was a game-changer for our healthcare analytics platform. His deep understanding of HIPAA compliance and data governance ensured we built a secure, scalable solution.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Director of Data Science',
      company: 'FinanceAI',
      content: 'Saify\'s ML feature store implementation accelerated our model development by 3x. His ability to bridge data engineering and ML operations is truly remarkable.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'David Park',
      role: 'CTO',
      company: 'DataFlow Inc',
      content: 'The real-time streaming pipelines Saify built reduced our processing latency by 80%. His technical expertise and leadership made our digital transformation a success.',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Testimonials
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-8"></div>
          <p
            className={`max-w-3xl mx-auto text-lg ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            What colleagues and clients say about working with me
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className={`relative p-8 md:p-12 rounded-2xl ${
                darkMode ? 'bg-slate-800' : 'bg-slate-50'
              } shadow-xl`}
            >
              <Quote
                className="absolute top-8 left-8 text-cyan-500/20"
                size={48}
              />

              <div className="relative z-10">
                <p
                  className={`text-lg md:text-xl mb-8 leading-relaxed italic ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500"
                  />
                  <div>
                    <div
                      className={`font-bold text-lg ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-cyan-500">
                      {testimonials[currentIndex].role}
                    </div>
                    <div
                      className={`text-sm ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={handlePrev}
              className={`p-3 rounded-full ${
                darkMode ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 text-cyan-600'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={24} />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-cyan-500 w-8'
                      : darkMode
                      ? 'bg-slate-700'
                      : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              className={`p-3 rounded-full ${
                darkMode ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 text-cyan-600'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
