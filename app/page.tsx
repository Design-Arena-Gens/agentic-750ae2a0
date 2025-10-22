'use client';

import { motion } from 'framer-motion';
import { Brain, Sparkles, Target, Users, BookOpen, Rocket, ChevronRight, GraduationCap, TrendingUp, Award, Globe, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const courses = [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Master artificial intelligence and build intelligent systems",
      color: "from-blue-500 to-cyan-500",
      students: "50K+"
    },
    {
      icon: Rocket,
      title: "Full Stack Development",
      description: "Build modern web applications from scratch",
      color: "from-purple-500 to-pink-500",
      students: "75K+"
    },
    {
      icon: Target,
      title: "Data Science & Analytics",
      description: "Transform data into actionable insights",
      color: "from-orange-500 to-red-500",
      students: "45K+"
    },
    {
      icon: Zap,
      title: "Cloud Computing",
      description: "Master AWS, Azure, and Google Cloud platforms",
      color: "from-green-500 to-teal-500",
      students: "40K+"
    },
    {
      icon: Globe,
      title: "Blockchain & Web3",
      description: "Build decentralized applications of tomorrow",
      color: "from-indigo-500 to-purple-500",
      students: "30K+"
    },
    {
      icon: Award,
      title: "Cybersecurity",
      description: "Protect systems and secure digital infrastructure",
      color: "from-red-500 to-pink-500",
      students: "35K+"
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Personalized learning paths adapted to your pace and style"
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn from industry professionals and experienced educators"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Job placement assistance and career development support"
    },
    {
      icon: GraduationCap,
      title: "Certified Programs",
      description: "Industry-recognized certifications to boost your credentials"
    }
  ];

  const stats = [
    { label: "Active Learners", value: "500K+", icon: Users },
    { label: "Course Completion", value: "94%", icon: Award },
    { label: "Career Transitions", value: "50K+", icon: TrendingUp },
    { label: "Industry Partners", value: "200+", icon: Globe }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                IIFS
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#courses" className="text-slate-700 hover:text-blue-600 transition">Courses</a>
              <a href="#features" className="text-slate-700 hover:text-blue-600 transition">Features</a>
              <a href="#about" className="text-slate-700 hover:text-blue-600 transition">About</a>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">
                Transforming Indian Education
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6">
              Indian Institute of
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Future Skills
              </span>
            </h1>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10">
              Empowering millions of learners with AI-powered education.
              Build skills for tomorrow, starting today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 shadow-xl hover:shadow-2xl transition"
              >
                <span>Start Learning Free</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-slate-800 px-8 py-4 rounded-full font-semibold border-2 border-slate-200 hover:border-blue-600 transition"
              >
                Explore Courses
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <div className="relative mt-20">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute left-10 top-20 bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-2xl shadow-xl"
            >
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-10 top-10 bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl shadow-xl"
            >
              <Rocket className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute left-1/2 top-40 bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-2xl shadow-xl"
            >
              <Target className="w-8 h-8 text-white" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Future-Ready Courses
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Master in-demand skills with our AI-powered curriculum
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative group"
              >
                <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  hoveredCard === index ? 'transform -translate-y-2' : ''
                }`}>
                  <div className={`bg-gradient-to-r ${course.color} p-4 rounded-xl inline-block mb-6`}>
                    <course.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{course.title}</h3>
                  <p className="text-slate-600 mb-6">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-slate-500">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{course.students} learners</span>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-blue-600 transition-transform ${
                      hoveredCard === index ? 'transform translate-x-1' : ''
                    }`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose IIFS?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the future of education with cutting-edge technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Future?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join half a million learners building skills for tomorrow's opportunities
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition inline-flex items-center space-x-2"
            >
              <span>Start Your Journey Today</span>
              <Rocket className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">IIFS</span>
              </div>
              <p className="text-slate-400">
                Transforming Indian education through AI-powered learning
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Courses</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">AI & ML</a></li>
                <li><a href="#" className="hover:text-white transition">Web Development</a></li>
                <li><a href="#" className="hover:text-white transition">Data Science</a></li>
                <li><a href="#" className="hover:text-white transition">Cloud Computing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Partners</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 Indian Institute of Future Skills. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
