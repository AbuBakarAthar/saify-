import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

const Contact = ({ darkMode }: ContactProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'saifyk.data@gmail.com',
      href: 'mailto:saifyk.data@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '(551) 277-5537',
      href: 'tel:+15512775537',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Jersey City, NJ',
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/saify-eng',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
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
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-8"></div>
          <p
            className={`max-w-3xl mx-auto text-lg ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Open to remote opportunities and collaborative projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3
              className={`text-2xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Contact Information
            </h3>

            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const content = (
                  <motion.div
                    key={index}
                    className={`flex items-center gap-4 p-4 rounded-xl ${
                      darkMode ? 'bg-slate-900' : 'bg-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-3 bg-cyan-500/10 rounded-lg">
                      <Icon className="text-cyan-500" size={24} />
                    </div>
                    <div>
                      <div
                        className={`text-sm ${
                          darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {info.label}
                      </div>
                      <div
                        className={`font-medium ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {info.value}
                      </div>
                    </div>
                  </motion.div>
                );

                return info.href ? (
                  <a key={index} href={info.href}>
                    {content}
                  </a>
                ) : (
                  content
                );
              })}
            </div>

            <div>
              <h4
                className={`text-xl font-bold mb-4 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Connect With Me
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 rounded-lg ${
                        darkMode ? 'bg-slate-900' : 'bg-white'
                      }`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="text-cyan-500" size={24} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-xl ${
                darkMode ? 'bg-slate-900' : 'bg-white'
              } shadow-lg`}
            >
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className={`block mb-2 font-medium ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg transition-all focus:ring-2 focus:ring-cyan-500 outline-none ${
                    darkMode
                      ? 'bg-slate-800 text-white border border-slate-700'
                      : 'bg-slate-50 text-slate-900 border border-slate-300'
                  }`}
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="email"
                  className={`block mb-2 font-medium ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg transition-all focus:ring-2 focus:ring-cyan-500 outline-none ${
                    darkMode
                      ? 'bg-slate-800 text-white border border-slate-700'
                      : 'bg-slate-50 text-slate-900 border border-slate-300'
                  }`}
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className={`block mb-2 font-medium ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`w-full px-4 py-3 rounded-lg transition-all focus:ring-2 focus:ring-cyan-500 outline-none resize-none ${
                    darkMode
                      ? 'bg-slate-800 text-white border border-slate-700'
                      : 'bg-slate-50 text-slate-900 border border-slate-300'
                  }`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                  submitStatus === 'success'
                    ? 'bg-green-500 text-white'
                    : 'bg-cyan-500 text-white hover:bg-cyan-600'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : submitStatus === 'success' ? (
                  'Message Sent!'
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
