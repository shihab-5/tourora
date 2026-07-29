"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircleQuestion } from "lucide-react";

const FAQS = [
  {
    question: "How do I book a tour package on Tourora?",
    answer:
      "Simply browse our destinations, choose your preferred package, and click 'Book Trip'. Once logged in, your reservation will be instantly processed and saved to your personal dashboard.",
  },
  {
    question: "What is Tourora's cancellation & refund policy?",
    answer:
      "We offer free cancellation up to 7 days before your tour departure date with 100% full refund. For cancellations within 7 days, partial refunds or flexible rescheduling options are available.",
  },
  {
    question: "Are flights and accommodations included in the tour packages?",
    answer:
      "Detailed inclusions are listed on each package page. Most featured packages include handpicked hotel accommodations, local transport, guided excursions, and select meals. Flights can be bundled upon request.",
  },
  {
    question: "Is travel insurance required when booking?",
    answer:
      "While optional, we strongly recommend comprehensive travel insurance covering medical emergencies and trip disruptions. We partner with top insurers to offer optional coverage during checkout.",
  },
  {
    question: "How do I contact customer support during my trip?",
    answer:
      "Our 24/7 support hotline and live chat are accessible directly from your account dashboard. Additionally, local certified tour guides are assigned to assist you on-site throughout your journey.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 bg-zinc-900/60 text-white border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            Got Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-400 text-sm">
            Everything you need to know about booking, traveling, and exploring with Tourora.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-zinc-950/80 border border-zinc-800/80 overflow-hidden transition-all duration-200 hover:border-zinc-700"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="font-bold text-white text-base sm:text-lg flex items-center gap-3 pr-4">
                    <MessageCircleQuestion className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-400"}`} />
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-emerald-400 bg-emerald-500/10" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-zinc-400 leading-relaxed border-t border-zinc-900/80">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
