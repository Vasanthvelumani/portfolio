import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center z-[9999]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="text-center"
      >
        <h1 className="text-6xl md:text-7xl font-bold text-cyan-400">
          Vasanth
        </h1>

        <p className="text-gray-300 text-xl mt-5 tracking-widest">
          Java Full Stack Developer
        </p>

        <div className="mt-8 flex justify-center gap-2">
          <span className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></span>
          <span className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
          <span className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
        </div>
      </motion.div>
    </div>
  );
}

export default Loader;