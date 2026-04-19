import { motion } from "framer-motion";
import AnimatedBackground from "@/components/common-components/Animatedbg";

export default function ServicesHero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <AnimatedBackground className="w-full px-6 sm:px-10 lg:px-20 py-24">

      <div className="max-w-4xl mx-auto text-center">

        {/* 🔥 Title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-4xl sm:text-5xl font-bold text-[#007682]"
        >
          Our Service
        </motion.h1>

        {/* 🔥 Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
          className="mt-6 text-lg sm:text-xl text-gray-700 leading-relaxed"
        >
          We focus on reducing errors, improving cash flow, and maintaining compliance through standardized workflows and continuous monitoring. By integrating domain expertise with disciplined operations, we help healthcare organizations streamline their financial processes and achieve reliable, measurable outcomes.
        </motion.p>

      </div>

    </AnimatedBackground>
  );
}