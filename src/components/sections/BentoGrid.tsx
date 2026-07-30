"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Languages,
  Laptop,
  CreditCard,
  CalendarCheck,
} from "lucide-react";

const bentoItems = [
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "15 Langbrae Drive, Halifax, NS B3M 3W5",
    className: "sm:col-span-2 lg:col-span-2",
    gradient: "from-blue-600/20 to-cyan-600/20",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description: "Evenings & weekends available by appointment",
    className: "sm:col-span-1 lg:col-span-1",
    gradient: "from-purple-600/20 to-pink-600/20",
  },
  {
    icon: Languages,
    title: "Multilingual",
    description: "Services in English & multiple languages",
    className: "sm:col-span-1 lg:col-span-1",
    gradient: "from-amber-600/20 to-orange-600/20",
  },
  {
    icon: Laptop,
    title: "100% Virtual Option",
    description: "Complete your taxes from the comfort of home",
    className: "sm:col-span-1 lg:col-span-1",
    gradient: "from-green-600/20 to-emerald-600/20",
  },
  {
    icon: CreditCard,
    title: "Affordable Pricing",
    description: "Transparent fees with no hidden charges",
    className: "sm:col-span-1 lg:col-span-1",
    gradient: "from-rose-600/20 to-red-600/20",
  },
  {
    icon: CalendarCheck,
    title: "Year-Round Availability",
    description: "Not just tax season — we're here 365 days a year for your financial needs",
    className: "sm:col-span-2 lg:col-span-2",
    gradient: "from-indigo-600/20 to-violet-600/20",
  },
];

export function BentoGrid() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
            At a Glance
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything You Need,{" "}
            <span className="text-gradient">One Place</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Designed around your convenience. Here&apos;s what makes working with us effortless.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bentoItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`relative group p-6 rounded-2xl glass overflow-hidden hover:bg-white/[0.07] transition-all duration-300 ${item.className}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-3 group-hover:border-white/20 transition-colors">
                  <item.icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
