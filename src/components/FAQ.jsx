import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How do I book a car?',
      answer: 'You can book a car by filling out our booking form on the contact page, calling us directly, or messaging us on WhatsApp. We will confirm your booking within minutes.',
    },
    {
      question: 'What is the minimum booking duration?',
      answer: 'For local trips, the minimum is 4 hours or 40 KM. For outstation trips, the minimum KM varies by car type (250-300 KM). Airport transfers have no minimum duration.',
    },
    {
      question: 'Are your drivers verified?',
      answer: 'Yes, all our drivers are professionally trained, background-verified, and have valid licenses. They are experienced and courteous.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept cash, UPI, bank transfers, and all major credit/debit cards. Payment can be made before or after the trip as per your preference.',
    },
    {
      question: 'Is there a cancellation policy?',
      answer: 'Free cancellation is allowed up to 24 hours before the scheduled pickup. Cancellations within 24 hours may attract a nominal fee.',
    },
    {
      question: 'Do you provide airport pickup and drop?',
      answer: 'Yes, we provide 24/7 airport pickup and drop services to and from Kolkata Airport (CCU). Our drivers track flight status to ensure timely pickup.',
    },
    {
      question: 'Are the cars air-conditioned?',
      answer: 'All our cars are equipped with air-conditioning for your comfort. We ensure the AC is properly maintained and functional.',
    },
    {
      question: 'Can I request a specific car model?',
      answer: 'Yes, you can request a specific car model subject to availability. We recommend booking in advance for popular models.',
    },
  ]

  return (
    <section id="faq" className="py-20 bg-primary relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">Frequently Asked Questions</h2>
          <p className="section-subtitle">Got Questions? We Have Answers</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between"
              >
                <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-accent flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-accent flex-shrink-0" />
                )}
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-gray-300">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
