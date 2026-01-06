import Card from "../../components/card/card";
import Auperro from "../../audio/animales/perro.mp3";
import Augato from "../../audio/animales/gato.mp3";
import Auoso from "../../audio/animales/oso.mp3";
import Autigre from "../../audio/animales/tigre.mp3";
import Aumishasho from "../../audio/animales/mishasho.mp3";
import Ausapo from "../../audio/familia/sapo.mp3";
import Aucangrejo from "../../audio/familia/cangrejo.mp3";
import Aurana from "../../audio/familia/rana.mp3";

import IPerro from "../../assets/images/animales/perro.jpg";
import IGato from "../../assets/images/animales/gato.jpg";
import IOso from "../../assets/images/animales/eso.jpg";
import ITigre from "../../assets/images/animales/tigre.jpg";
import IMishasho from "../../assets/images/animales/mishasho.jpg";
import Icangrejo from "../../assets/images/animales/cangrejo.jpg";
import Isapo from "../../assets/images/animales/sapo.jpg";
import Irana from "../../assets/images/animales/rana.jpg";
import { motion } from "framer-motion";

const Animales = () => {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          POTSOMENTOTSIPE - ANIMALES
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Conoce los nombres de los animales en Ashaninka.
        </motion.p>
      </header>

      <section className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Card
            title="Otsiti"
            imageSrc={IPerro}
            audioSrc={Auperro}
            overlayText="Perro"
          />
          <Card
            title="Mishi"
            imageSrc={IGato}
            audioSrc={Augato}
            overlayText="Gato"
          />
          <Card
            title="Meni"
            imageSrc={IOso}
            audioSrc={Auoso}
            overlayText="Oso"
          />
          <Card
            title="Maniti"
            imageSrc={ITigre}
            audioSrc={Autigre}
            overlayText="Tigre"
          />
          <Card
            title="Kapeshi"
            imageSrc={IMishasho}
            audioSrc={Aumishasho}
            overlayText="Mishasho"
          />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <h2 className="text-xl font-semibold text-secondary-700">Anfibios y Crustáceos</h2>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Card
            title="MASHERO"
            imageSrc={Isapo}
            audioSrc={Ausapo}
            overlayText="SAPO"
          />
          <Card
            title="OSHERO"
            imageSrc={Icangrejo}
            audioSrc={Aucangrejo}
            overlayText="CANGREJO"
          />
          <Card
            title="PIRINTO"
            imageSrc={Irana}
            audioSrc={Aurana}
            overlayText="RANA"
          />
        </div>
      </section>
    </div>
  );
};

export default Animales;
