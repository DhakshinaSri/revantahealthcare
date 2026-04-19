import { motion } from "framer-motion";

export default function EndCard() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full px-6 sm:px-10 lg:px-20 py-20 bg-[#00768220]">
      
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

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

      </div>
    </section>
  );
}