"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Clock, HeartHandshake } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "CPA Certified",
    description: "Fully licensed Chartered Professional Accountant with expertise in Canadian tax law.",
  },
  {
    icon: Clock,
    title: "Timely Service",
    description: "Never miss a deadline. We ensure all filings are completed accurately and on time.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description: "Every client receives dedicated attention. Your financial goals become our priority.",
  },
];

const highlights = [
  "Registered with CPA Nova Scotia",
  "Expertise in Canadian & International Tax",
  "Serving Halifax & surrounding areas",
  "Online appointments available",
  "Multilingual services offered",
  "Affordable & transparent pricing",
];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/5 via-transparent to-purple-950/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Halifax&apos;s{" "}
              <span className="text-gradient">Most Trusted</span> CPA Firm
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              At Global Crest CPA, we believe every individual and business deserves
              access to exceptional financial guidance. Located in the heart of Halifax,
              Nova Scotia, we combine professional expertise with a personal touch to
              deliver outstanding accounting services.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether you&apos;re filing your first tax return as a newcomer to Canada or
              managing complex corporate finances, our team provides the knowledge and
              support you need to succeed financially.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative p-6 rounded-2xl glass hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-blue-500/40 transition-colors">
                    <value.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{value.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-[#030712] flex items-center justify-center text-xs text-white font-medium"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-400">Join 500+ happy clients</span>
              </div>
              <p className="text-gray-300 text-sm italic">
                &ldquo;Global Crest CPA has been managing our taxes for years. Their attention
                to detail and proactive advice has saved us thousands.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
