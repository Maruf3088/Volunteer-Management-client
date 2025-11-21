import React from "react";
import faq from "../assets/faq.svg";
import { motion } from "framer-motion";

const Faq = () => {
  return (
    <div className="w-full py-16 px-6 ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left side image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <motion.img
            src={faq}
            alt="FAQ Illustration"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-72 md:w-96 drop-shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

        {/* Right side FAQ content */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left mb-8"
          >
            <span className="meta-badge small inline-block mb-3">FAQ</span>
            <h1 className="premium-title text-base-content mb-2">
              Frequently Asked <span className="text-green-400">Questions</span>
            </h1>
            <div
              className="w-28 h-1 rounded-full mb-3"
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
              }}
            />
            <p className="premium-subtitle text-sm md:text-base max-w-md mx-auto md:mx-0">
              Find answers to the most common questions about volunteering,
              applying, and managing your posts.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="join join-vertical shadow-lg rounded-lg border border-base-200 overflow-hidden"
          >
            {/* Q1 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              className="collapse collapse-arrow join-item border-b border-base-200 hover:bg-base-200/40 transition-all duration-200"
            >
              <input type="radio" name="faq" defaultChecked />
              <div className="collapse-title font-semibold text-base-content">
                How do I apply to become a volunteer?
              </div>
              <div className="collapse-content text-base-content/80 text-sm leading-relaxed">
                Log in to your account, open any volunteer post, and click the
                “Be a Volunteer” button. Fill in your details and submit your
                application.
              </div>
            </motion.div>

            {/* Q2 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              className="collapse collapse-arrow join-item border-b border-base-200 hover:bg-base-200/40 transition-all duration-200"
            >
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-base-content">
                Can I cancel my volunteer application?
              </div>
              <div className="collapse-content text-base-content/80 text-sm leading-relaxed">
                Yes. Go to “My Volunteer Applications,” find your submitted
                request, and click “Cancel.” The organizer will be notified.
              </div>
            </motion.div>

            {/* Q3 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              className="collapse collapse-arrow join-item border-b border-base-200 hover:bg-base-200/40 transition-all duration-200"
            >
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-base-content">
                How do I create a volunteer need post?
              </div>
              <div className="collapse-content text-base-content/80 text-sm leading-relaxed">
                After logging in, go to “Add Volunteer Post,” enter the event
                details, deadline, number of volunteers needed, and publish your
                post.
              </div>
            </motion.div>

            {/* Q4 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              className="collapse collapse-arrow join-item hover:bg-base-200/40 transition-all duration-200"
            >
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-base-content">
                Why was my volunteer application rejected?
              </div>
              <div className="collapse-content text-base-content/80 text-sm leading-relaxed">
                Applications may be rejected if volunteer slots are full,
                deadlines are crossed, or the organizer selects someone else
                based on availability or specific requirements.
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
