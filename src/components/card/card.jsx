import { useRef } from "react";
import { motion } from "framer-motion";
import { Play, Volume2 } from "lucide-react";

const Card = ({ imageSrc, audioSrc, title, overlayText }) => {
  const audioRef = useRef(null);

  const handlePlayAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 w-full max-w-[280px]"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white font-medium text-lg">{overlayText}</span>
        </div>
        <button
          onClick={handlePlayAudio}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-primary-500 hover:text-white transition-all duration-300 transform scale-0 group-hover:scale-100"
        >
          <Volume2 size={20} />
        </button>
      </div>

      <div className="p-4 flex flex-col items-center gap-3">
        <h3 className="text-xl font-bold text-secondary-800 tracking-tight">
          {title}
        </h3>
        <button
          className="w-full bg-secondary-900 hover:bg-primary-600 text-white py-2.5 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-300"
          onClick={handlePlayAudio}
        >
          <Play size={18} fill="currentColor" />
          <span>Escuchar</span>
        </button>
      </div>

      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        className="hidden"
      />
    </motion.div>
  );
};

export default Card;
