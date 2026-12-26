import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const NotFound = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 pt-28 pb-20">
      <div className="text-center max-w-md">
        <p className="text-[#915EFF] text-sm font-semibold tracking-[0.25em]">
          404
        </p>
        <h1 className="text-white text-3xl font-bold tracking-tight mt-2">
          Page not found
        </h1>
        <p className="text-secondary text-[15px] leading-relaxed mt-3">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-white/90 text-black text-xs font-semibold transition-colors duration-200"
        >
          <FaArrowLeft className="text-[10px]" />
          Back to home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
