"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  DollarSign,
  Headphones,
  Globe,
  Lock,
} from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";

const reasons = [
  {
    icon: Shield,
    title: "CRA Compliance Guaranteed",
    description: "Never worry about audits or penalties. We ensure every filing meets CRA standards.",
    stat: "100%",
    statLabel: "Accuracy Rate",
  },
  {
    icon: DollarSign,
    title: "Maximize Your Refund",
    description: "Our experts find every eligible deduction and credit to put more money back in your pocket.",
    stat: "$12K+",
    statLabel: "Avg. Savings",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Quick processing without sacrificing accuracy. Most returns completed within 48 hours.",
    stat: "48hrs",
    statLabel: "Turnaround",
  },
  {
    icon: Headphones,
    title: "Year-Round Support",
    description: "Tax questions don't wait for April. We're available whenever you need guidance.",
    stat: "365",
    statLabel: "Days Available",
  },
  {
    icon: Globe,
    title: "Online & In-Person",
    description: "Flexible service options. Meet us at our Halifax office or connect virtually from anywhere.",
    stat: "2",
    statLabel: "Service Modes",
  },
  {
    icon: Lock,
    title: "Secure & Confidential",
    description: "Your financial data is protected with industry-leading security protocols.",
    stat: "256-bit",
    statLabel: "Encryption",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The <span className="text-gradient-gold">Gold Standard</span> in Accounting
          </h2>
          <p className="text-gray-400 text-lg">
            We go beyond filing returns. Our proactive approach ensures your
            financial health is always at its best.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative h-full p-6 rounded-2xl glass overflow-hidden hover:bg-white/[0.07] transition-all duration-300">
                {index === 0 && <BorderBeam duration={12} />}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
                      <reason.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">{reason.stat}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                        {reason.statLabel}
                      </p>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
