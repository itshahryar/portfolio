import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import ProjectCard from "../components/projects/ProjectCard";

const Works = () => {
  return (
    <>
      <div className="mt-5">
        <p className="text-secondary uppercase text-sm tracking-wider">My work</p>
        <h2 className="text-white text-3xl font-bold mt-1">Projects.</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-relaxed">
          Real-world work across AI systems, chatbots, web and mobile apps, and UI/UX designs.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
