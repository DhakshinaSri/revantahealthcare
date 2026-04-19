import { motion } from "framer-motion";
import Button from "@/components/common-components/Button";

export default function WhyChoose() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full px-6 sm:px-10 lg:px-20 py-20 bg-[#CEDD8820]">
      
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* 🔥 Title (Centered Pill) */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-sm sm:text-base font-semibold text-black bg-[#59B4C730] rounded-full px-6 py-2 w-fit mx-auto"
        >
          Why Revanta Healthcare
        </motion.h2>

        {/* 🔥 Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-2xl sm:text-3xl text-black leading-relaxed"
        >
          Choosing the right RCM partner requires trust and clarity. Revanta Healthcare is built on both.
        </motion.p>

        {/* 🔥 CTA Button */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Button text="Get Started" to="/contact" variant="gotobutton" />
        </motion.div>

      </div>
    </section>
  );
}