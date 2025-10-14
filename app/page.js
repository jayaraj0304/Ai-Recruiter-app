'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { supabase } from "@/services/supabaseClient";
import {
  ArrowRight,
  Users2,
  LayoutDashboard,
  FileSearch,
  Sparkles,
  ClipboardCheck,
  Share2,
  BarChart3,
  Moon,
  Sun,
} from "lucide-react";
import Footer from "@/components/ui/footer";
import { useTheme } from "@/app/provider";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null);
    });
  }, []);

  const handleDashboardClick = () => {
    router.push(user ? "/dashboard" : "/auth");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-white via-blue-50 to-indigo-50 text-gray-900'
    }`}>
      {/* Header */}
      <header className={`w-full px-6 py-4 flex items-center justify-between sticky top-0 z-50 transition-colors duration-300 ${
        isDark 
          ? 'bg-gray-900 border-b border-gray-700 shadow-lg' 
          : 'bg-white shadow-sm'
      }`}>
        <div className="flex items-center">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={140} 
            height={32} 
            className={isDark ? 'filter invert' : ''}
          />
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a 
            href="#features" 
            className={`hover:text-blue-600 transition-colors ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Features
          </a>
          <a 
            href="#how-it-works" 
            className={`hover:text-blue-600 transition-colors ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            How It Works
          </a>
          <a 
            href="#pricing" 
            className={`hover:text-blue-600 transition-colors ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-4">

          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-all duration-300 ${
              isDark 
                ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Button 
            onClick={handleDashboardClick} 
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 transition-colors"
          >
            Dashboard
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 sm:px-8 py-20 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-full shadow-sm mb-4 transition-colors ${
            isDark
              ? 'bg-gray-800 border border-blue-800 text-blue-400'
              : 'bg-white border border-blue-200 text-blue-600'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          AI Recruitment Platform
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          AI-Powered <span className="text-blue-600">Interview Assistant</span> for Modern Recruiters
        </motion.h1>

        <motion.p
          className={`max-w-2xl mx-auto mt-4 text-lg transition-colors ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Let our AI voice agent conduct candidate interviews while you focus on finding the perfect match. Save time, reduce bias, and improve your hiring process.
        </motion.p>

        <motion.div
          className="mt-8 flex justify-center gap-4 flex-wrap"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            onClick={handleDashboardClick}
          >
            Create Interview <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button 
            variant="outline"
            className={isDark ? 'border-gray-600 text-white hover:bg-gray-800' : ''}
          >
            Watch Demo
          </Button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section 
        id="features" 
        className={`px-4 sm:px-8 py-20 transition-colors duration-300 ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}
      >
        <h2 className={`text-3xl font-bold text-center mb-12 transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "AI-Powered Matching",
              description: "Automatically find top candidates with skill-fit and role-fit scores.",
              icon: <Users2 className="text-blue-500 w-6 h-6" />,
            },
            {
              title: "Smart Dashboards",
              description: "Visual insights into interviews, candidate status, and performance.",
              icon: <LayoutDashboard className="text-indigo-500 w-6 h-6" />,
            },
            {
              title: "Auto-Screening",
              description: "LLM-based resume screening and prompt feedback generation.",
              icon: <FileSearch className="text-purple-500 w-6 h-6" />,
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-xl shadow-md border transition-all duration-300 hover:shadow-lg ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-full transition-colors ${
                  isDark ? 'bg-gray-700' : 'bg-blue-50'
                }`}>
                  {feature.icon}
                </div>
                <h3 className={`text-lg font-semibold transition-colors ${
                  isDark ? 'text-white' : 'text-gray-800'
                }`}>
                  {feature.title}
                </h3>
              </div>
              <p className={`transition-colors ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section 
        id="how-it-works" 
        className={`px-4 sm:px-8 py-20 transition-colors duration-300 ${
          isDark 
            ? 'bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-800' 
            : 'bg-gradient-to-tr from-indigo-50 to-blue-100'
        }`}
      >
        <h2 className={`text-3xl font-bold text-center mb-12 transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "1. Create Interview",
              icon: <ClipboardCheck className="w-6 h-6 text-blue-600" />,
              description: "Set up your job requirements and customize interview questions.",
            },
            {
              title: "2. Share with Candidates",
              icon: <Share2 className="w-6 h-6 text-indigo-600" />,
              description: "Send interview links to candidates to complete at their convenience.",
            },
            {
              title: "3. Review Results",
              icon: <BarChart3 className="w-6 h-6 text-purple-600" />,
              description: "Get AI-analyzed results, transcripts, and candidate comparisons.",
            },
          ].map((step, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-xl shadow-md border transition-all duration-300 hover:shadow-lg ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 border rounded-full transition-colors ${
                  isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
                }`}>
                  {step.icon}
                </div>
                <h3 className={`text-lg font-semibold transition-colors ${
                  isDark ? 'text-white' : 'text-gray-800'
                }`}>
                  {step.title}
                </h3>
              </div>
              <p className={`transition-colors ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer isDark={isDark} />
    </div>
  );
}