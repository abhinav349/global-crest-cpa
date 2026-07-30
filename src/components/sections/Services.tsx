"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  Building2,
  BookOpen,
  Receipt,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";

const services = [
  {
    icon: Calculator,
    title: "Personal Tax Returns",
    description:
      "Expert T1 preparation ensuring maximum refunds. We capture every eligible credit and deduction for employment, rental, and investment income.",
    gradient: "from-blue-500 to-cyan-500",
    features: ["T1 Returns", "Rental Income", "Investment Tax", "RRSP Optimization"],
  },
  {
    icon: Building2,
    title: "Corporate Tax Services",
    description:
      "Comprehensive T2 corporate tax solutions. Strategic planning to minimize tax liability while maintaining full CRA compliance.",
    gradient: "from-purple-500 to-pink-500",
    features: ["T2 Returns", "Tax Planning", "Financial Statements", "Dividend Strategy"],
  },
  {
    icon: BookOpen,
    title: "Bookkeeping",
    description:
      "Accurate and timely bookkeeping services to keep your business finances organized. Cloud-based solutions for real-time insights.",
    gradient: "from-amber-500 to-orange-500",
    features: ["Monthly Books", "Cloud Accounting", "Bank Reconciliation", "Payroll"],
  },
  {
    icon: Receipt,
    title: "GST/HST Filing",
    description:
      "Timely and accurate GST/HST return preparation and filing. Avoid penalties with our compliance-focused approach.",
    gradient: "from-green-500 to-emerald-500",
    features: ["GST Returns", "HST Filing", "ITCs Optimization", "Compliance"],
  },
  {
    icon: Users,
    title: "New Immigrant Tax",
    description:
      "Specialized tax services for newcomers to Canada. Navigate the Canadian tax system with confidence from your first filing.",
    gradient: "from-rose-500 to-red-500",
    features: ["First-time Filing", "Foreign Income", "Tax Credits", "Benefits Claims"],
  },
  {
    icon: Globe,
    title: "Virtual Services",
    description:
      "Convenient online accounting services accessible anywhere. Secure document sharing and video consultations for your comfort.",
    gradient: "from-indigo-500 to-violet-500",
    features: ["Online Portal", "Video Calls", "E-signatures", "Secure Upload"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Comprehensive{" "}
            <span className="text-gradient">Financial Solutions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            From personal tax returns to corporate accounting, we provide
            end-to-end financial services with a commitment to excellence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <MagicCard className="h-full group cursor-pointer">
                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <service.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-gray-300 border border-white/10"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center text-blue-400 text-sm font-medium group-hover:text-blue-300 transition-colors">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
