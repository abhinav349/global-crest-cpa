"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Small Business Owner",
    content:
      "Global Crest CPA transformed my business finances. Their bookkeeping service is meticulous and their tax advice saved me over $8,000 last year. Highly recommended!",
    rating: 5,
  },
  {
    name: "David K.",
    role: "New Immigrant",
    content:
      "As a newcomer to Canada, I was overwhelmed by the tax system. The team at Global Crest made everything easy to understand and ensured I received all eligible credits.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Freelancer",
    content:
      "I've been using their services for 2 years now. They are always responsive, professional, and go above and beyond. My tax returns are always done perfectly.",
    rating: 5,
  },
  {
    name: "Michael T.",
    role: "Real Estate Investor",
    content:
      "Excellent service for my rental properties and investment income. They handle everything from bookkeeping to year-end filings. True professionals.",
    rating: 5,
  },
  {
    name: "Angela W.",
    role: "Corporate Client",
    content:
      "Our corporation's tax planning and compliance is in great hands. They provide strategic advice that has genuinely improved our bottom line.",
    rating: 5,
  },
  {
    name: "James L.",
    role: "Individual Client",
    content:
      "Fast, accurate, and affordable. I get my maximum refund every year thanks to their attention to detail. The online process is super convenient.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/5 via-transparent to-blue-950/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say
            about their experience with Global Crest CPA.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl glass hover:bg-white/[0.07] transition-all duration-300"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
