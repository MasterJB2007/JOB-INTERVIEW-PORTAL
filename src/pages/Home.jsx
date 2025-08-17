// Fully Enhanced Home.jsx for Interview Platform
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import Footer from "@/components/Footer";

import { useNavigate } from "react-router-dom";
import { Users2, BrainCircuit, FileText } from "lucide-react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white relative overflow-hidden">
      <svg
        className="absolute -top-64 -left-64 w-[800px] h-[800px] opacity-20"
        viewBox="0 0 800 800"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#0FCFEC" offset="0%" />
            <stop stopColor="#10B981" offset="100%" />
          </linearGradient>
        </defs>
        <circle cx="400" cy="400" r="300" fill="url(#heroGradient)" />
      </svg>

      {/* Hero Content */}
      <section className="relative z-10 text-center pt-32 pb-20 px-6">
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-6 text-cyan-300"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Ace Your Tech Interviews
        </motion.h2>
        <motion.p
          className="max-w-xl mx-auto text-gray-300 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Practice quizzes, mock interviews, resume building — all in one place.
          Tailored to help you succeed.
        </motion.p>
        <motion.button
          onClick={() => navigate("/quiz")}
          className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold shadow-lg"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Get Started
        </motion.button>
      </section>

      <section className="py-20 px-6 bg-[#1e293b]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Users2 size={40} className="text-emerald-400" />,
              title: "Mock Interviews",
              desc: "Simulate real-world interviews and improve.",
              link: "/interview",
            },
            {
              icon: <BrainCircuit size={40} className="text-blue-400" />,
              title: "Quizzes",
              desc: "Master topics with focused quizzes.",
              link: "/quiz",
            },
            {
              icon: <FileText size={40} className="text-purple-400" />,
              title: "Resume Builder",
              desc: "Craft a professional resume effortlessly.",
              link: "/resume",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              onClick={() => navigate(f.link)}
              className="bg-white/10 p-8 rounded-xl shadow-md hover:shadow-emerald-500/30 cursor-pointer transition"
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-white">{f.title}</h3>
              <p className="text-gray-300">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-emerald-300 mb-8">
          What Our Users Say
        </h3>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Alice, Software Dev",
              text: "Thanks to this platform, I aced my interviews at top companies!",
            },
            {
              name: "Bob, Data Engineer",
              text: "The quizzes helped me identify my weak points fast.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              className="bg-white/10 p-6 rounded-xl text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 * i }}
            >
              <p className="mb-4">"{t.text}"</p>
              <p className="font-semibold">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

    

      <Footer />
    </div>
  );
};

export default Home;
