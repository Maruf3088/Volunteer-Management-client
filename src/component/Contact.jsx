import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="w-full py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Info Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <span className="meta-badge small inline-block">Contact</span>
          <h1 className="premium-title text-base-content">
            Get in <span className="text-green-400">Touch</span>
          </h1>
          <div
            className="w-24 h-1 rounded-full"
            style={{
              background:
                "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
            }}
          />
          <p className="premium-subtitle text-base leading-relaxed max-w-md">
            We’d love to hear from you! Whether you’re an organizer or a
            volunteer, feel free to reach out — we’ll get back to you soon.
          </p>

          <div className="space-y-4">
            {[
              {
                icon: FaEnvelope,
                text: "support@unityserve.org",
                delay: 0.2,
              },
              {
                icon: FaPhoneAlt,
                text: "+880 1234 567 890",
                delay: 0.3,
              },
              {
                icon: FaMapMarkerAlt,
                text: "22/7 Dhanmondi, Dhaka, Bangladesh",
                delay: 0.4,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: item.delay, duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 group"
              >
                <div className="p-3 rounded-full bg-green-400/10 group-hover:bg-green-400/20 transition-colors duration-300">
                  <item.icon className="text-green-400 text-lg group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-base-content/90 text-sm md:text-base">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-6"
          >
            <p className="text-base-content/70 text-sm">
              Our support team is available Mon–Fri, 9:00 AM–6:00 PM
            </p>
          </motion.div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          viewport={{ once: true }}
          className="bg-black p-8 rounded-3xl shadow-2xl border border-white/10"
        >
          <form className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <label className="block text-gray-400 text-sm font-medium mb-2 ml-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-neutral-900 text-white placeholder-gray-600 rounded-xl px-4 py-3.5 border-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <label className="block text-gray-400 text-sm font-medium mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-neutral-900 text-white placeholder-gray-600 rounded-xl px-4 py-3.5 border-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <label className="block text-gray-400 text-sm font-medium mb-2 ml-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full bg-neutral-900 text-white placeholder-gray-600 rounded-xl px-4 py-3.5 border-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300 resize-none"
                required
              ></textarea>
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn w-full mt-2 bg-white text-black hover:bg-gray-200 border-none rounded-xl text-lg font-bold h-12"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
