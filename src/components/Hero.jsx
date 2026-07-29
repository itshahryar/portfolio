import { motion } from "framer-motion";
import { styles } from "../style";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div className="flex-1">
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">Shahryar</span>
          </h1>

          <p className="mt-2 text-white text-[14px] sm:text-[10px] lg:text-lg italic mb-4">
            "Building scalable AI-powered full-stack products with clean architecture and practical AI."
          </p>

          <div className={`${styles.heroSubText} mt-2 text-white-100 flex flex-col gap-2 py-2`}>
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-[#915EFF]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              ASE | Full-Stack Developer (MERN, Next.js, FastAPI)
            </span>
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-[#915EFF]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              Frontend AI Engineer Intern | AI Integration | LLMs & RAG Systems
            </span>
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-[#915EFF]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
              CUI '25
            </span>
          </div>

          {/* Download CV Button with shine effect */}
          <motion.a
            href="/Shahryar Resume (Full Stack).pdf"
            download="Shahryar_Resume_Full_Stack.pdf"
            className="mt-6 relative overflow-hidden inline-flex items-center justify-center px-3 py-1.5 sm:px-5 sm:py-2.5 bg-[#915EFF] text-white font-medium rounded-lg shadow-lg hover:bg-[#7a4de6] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-opacity-50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Shine effect */}
            <motion.span
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{ transform: 'skewX(-25deg)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: 'linear',
                repeatType: 'loop'
              }}
            />
            
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2 relative z-10" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span className="text-xs sm:text-sm relative z-10">Grab My Resume</span>
          </motion.a>
        </div>
      </div>

      <div className="absolute xs:bottom-20 bottom-24 w-full flex justify-center items-center">
        <button
          type="button"
          onClick={() => {
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          <motion.div 
            className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-center p-2"
            animate={{ y: [0, 8, 0] }}
            whileHover={{ 
              borderColor: "#915EFF",
              scale: 1.1,
              transition: { duration: 0.3 }
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          >
            <motion.span 
              className="block w-3 h-3 border-b-4 border-r-4 border-secondary rotate-45 transform"
              whileHover={{ 
                borderColor: "#915EFF",
                transition: { duration: 0.3 }
              }}
            />
          </motion.div>
        </button>
      </div>
    </section>
  );
};

export default Hero;

