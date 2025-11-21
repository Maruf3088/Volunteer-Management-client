import React, { useEffect } from "react";
import Banner from "../component/Banner";
import VoluteerPostCard from "../component/VoluteerPostCard";
import MyMarquee from "../component/Mymaquee";
import Faq from "../component/Faq";
import Contact from "../component/Contact";
import useInView from "../hooks/useInView";
import { motion, useAnimation } from "framer-motion";
import {
  FaSearch,
  FaUserPlus,
  FaHandsHelping,
  FaUsers,
  FaProjectDiagram,
  FaClock,
} from "react-icons/fa";

const Home = () => {
  const [howRef, howInView] = useInView({ once: true, threshold: 0.18 });
  const [impactRef, impactInView] = useInView({ once: true, threshold: 0.18 });
  const howControls = useAnimation();
  const impactControls = useAnimation();

  useEffect(() => {
    if (howInView) howControls.start("show");
  }, [howInView, howControls]);

  useEffect(() => {
    if (impactInView) impactControls.start("show");
  }, [impactInView, impactControls]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Purple orb - top left */}
        <div
          className="absolute w-[900px] h-[900px] rounded-full animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, rgba(139, 92, 246, 0) 70%)',
            top: '-15%',
            left: '-15%',
            filter: 'blur(90px)',
          }}
        />

        {/* Green orb - right side */}
        <div
          className="absolute w-[850px] h-[850px] rounded-full animate-float-medium"
          style={{
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.75) 0%, rgba(34, 197, 94, 0) 70%)',
            top: '15%',
            right: '-10%',
            filter: 'blur(85px)',
            animationDelay: '1.5s',
          }}
        />

        {/* Blue orb - bottom left */}
        <div
          className="absolute w-[880px] h-[880px] rounded-full animate-float-fast"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.7) 0%, rgba(59, 130, 246, 0) 70%)',
            bottom: '-20%',
            left: '5%',
            filter: 'blur(88px)',
            animationDelay: '3s',
          }}
        />

        {/* Pink orb - bottom right */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.65) 0%, rgba(236, 72, 153, 0) 70%)',
            bottom: '5%',
            right: '10%',
            filter: 'blur(80px)',
            animationDelay: '4.5s',
          }}
        />

        {/* Teal orb - center */}
        <div
          className="absolute w-[750px] h-[750px] rounded-full animate-float-medium"
          style={{
            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.8) 0%, rgba(20, 184, 166, 0) 70%)',
            top: '45%',
            left: '45%',
            filter: 'blur(75px)',
            animationDelay: '2s',
          }}
        />

        {/* Orange accent - top center */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full animate-float-fast"
          style={{
            background: 'radial-gradient(circle, rgba(251, 146, 60, 0.6) 0%, rgba(251, 146, 60, 0) 70%)',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            filter: 'blur(70px)',
            animationDelay: '0.5s',
          }}
        />

        {/* Yellow accent - middle right */}
        <div
          className="absolute w-[650px] h-[650px] rounded-full animate-float-medium"
          style={{
            background: 'radial-gradient(circle, rgba(234, 179, 8, 0.55) 0%, rgba(234, 179, 8, 0) 70%)',
            top: '50%',
            right: '15%',
            filter: 'blur(65px)',
            animationDelay: '3.5s',
          }}
        />

        {/* Indigo accent - middle left */}
        <div
          className="absolute w-[680px] h-[680px] rounded-full animate-float-fast"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.7) 0%, rgba(99, 102, 241, 0) 70%)',
            top: '35%',
            left: '10%',
            filter: 'blur(68px)',
            animationDelay: '2.5s',
          }}
        />
      </div>

      {/* Content */}
      <div className="space-y-12 relative z-10">
        <Banner />

        {/* How it Works - animated with framer-motion */}
        <motion.section
          ref={howRef}
          className="container mx-auto px-4"
          initial="hidden"
          animate={howControls}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.12, when: "beforeChildren" },
            },
          }}
        >
          <div className="text-center mb-6">
            <span className="meta-badge small mb-3 inline-block">How-To</span>
            <h3 className="premium-title">How It Works</h3>
            <div
              className="mx-auto mt-3 mb-4 w-24 h-1 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
              }}
            />
            <p className="premium-subtitle max-w-2xl mx-auto">
              Three simple steps to get involved and make an impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
              }}
              className="p-6 rounded-xl glass-strong border border-base-200 premium-card text-center"
            >
              <div
                className="w-20 h-20 rounded-xl mx-auto flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(96,165,250,0.14), rgba(52,211,153,0.12))",
                }}
              >
                <FaSearch className="text-2xl text-base-content/90" />
              </div>
              <h4 className="text-xl font-bold mb-2">Browse Opportunities</h4>
              <p className="text-base-content/80">
                Find nearby volunteering posts that match your skills and
                interests.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
              }}
              className="p-6 rounded-xl glass-strong border border-base-200 premium-card text-center"
            >
              <div
                className="w-20 h-20 rounded-xl mx-auto flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(52,211,153,0.12), rgba(96,165,250,0.12))",
                }}
              >
                <FaUserPlus className="text-2xl text-base-content/90" />
              </div>
              <h4 className="text-xl font-bold mb-2">Sign Up</h4>
              <p className="text-base-content/80">
                Register quickly and join the team — communication handled in-app.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
              }}
              className="p-6 rounded-xl glass-strong border border-base-200 premium-card text-center"
            >
              <div
                className="w-20 h-20 rounded-xl mx-auto flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(251,146,60,0.10), rgba(240, 196, 250,0.08))",
                }}
              >
                <FaHandsHelping className="text-2xl text-base-content/90" />
              </div>
              <h4 className="text-xl font-bold mb-2">Show Up & Help</h4>
              <p className="text-base-content/80">
                Attend the event, help the cause, and share your experience with
                others.
              </p>
            </motion.div>
          </div>
        </motion.section>

        <MyMarquee />

        {/* Posts */}
        <VoluteerPostCard />

        {/* Impact Snapshot - animated with framer-motion */}
        <motion.section
          ref={impactRef}
          className="container mx-auto px-4"
          initial="hidden"
          animate={impactControls}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, when: "beforeChildren" } },
          }}
        >
          <div className="text-center mb-6">
            <span className="meta-badge small mb-3 inline-block">Impact</span>
            <h3 className="premium-title">Impact Snapshot</h3>
            <div
              className="mx-auto mt-3 mb-4 w-20 h-1 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
              }}
            />
            <p className="premium-subtitle">Real numbers. Real change.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
              }}
              className="p-6 rounded-xl glass-strong text-center border border-base-200 premium-card"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(96,165,250,0.12), rgba(52,211,153,0.10))",
                }}
              >
                <FaUsers className="text-xl text-base-content/90" />
              </div>
              <div className="text-3xl font-bold">1.2k+</div>
              <div className="text-sm text-base-content/80">Volunteers</div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
              }}
              className="p-6 rounded-xl glass-strong text-center border border-base-200 premium-card"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(52,211,153,0.12), rgba(96,165,250,0.10))",
                }}
              >
                <FaProjectDiagram className="text-xl text-base-content/90" />
              </div>
              <div className="text-3xl font-bold">850+</div>
              <div className="text-sm text-base-content/80">Projects</div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
              }}
              className="p-6 rounded-xl glass-strong text-center border border-base-200 premium-card"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(251,146,60,0.10), rgba(240,196,250,0.08))",
                }}
              >
                <FaClock className="text-xl text-base-content/90" />
              </div>
              <div className="text-3xl font-bold">45k+</div>
              <div className="text-sm text-base-content/80">Hours Donated</div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.995 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
              }}
              className="p-6 rounded-xl glass-strong text-center border border-base-200 premium-card"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(96,165,250,0.10), rgba(34,197,94,0.08))",
                }}
              >
                <FaHandsHelping className="text-xl text-base-content/90" />
              </div>
              <div className="text-3xl font-bold">120+</div>
              <div className="text-sm text-base-content/80">Communities</div>
            </motion.div>
          </div>
        </motion.section>

        <Faq />
        <Contact />
      </div>
    </div>
  );
};

export default Home;
