import Card from "../../components/card/card";
import Aublanco from "../../audio/color/blanco.mp3";
import Aunegro from "../../audio/color/negro.mp3";
import Auverde from "../../audio/color/verde.mp3";
import Aurojo from "../../audio/color/rojo.mp3";
import Auamarillo from "../../audio/color/amarillo.mp3";
import Aumarron from "../../audio/color/marron.mp3";

import iblanco from "../../assets/images/colores/blanco.jpeg";
import inegro from "../../assets/images/colores/negr0.jpg";
import iverde from "../../assets/images/colores/verde.jpg";
import irojo from "../../assets/images/colores/rojo.jpg";
import iamarillo from "../../assets/images/colores/amarillo.jpg";
import imarron from "../../assets/images/colores/marron.jpg";
import { motion } from "framer-motion";

const Colores = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          POTSOMENTOTSIPE - LOS COLORES
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Aprende los colores básicos en Ashaninka.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Card
          title="Kitamarori"
          imageSrc={iblanco}
          audioSrc={Aublanco}
          overlayText="Blanco"
        />
        <Card
          title="Kisari"
          imageSrc={inegro}
          audioSrc={Aunegro}
          overlayText="Negro"
        />
        <Card
          title="Kenashiri"
          imageSrc={iverde}
          audioSrc={Auverde}
          overlayText="Verde"
        />
        <Card
          title="Kityonkari"
          imageSrc={irojo}
          audioSrc={Aurojo}
          overlayText="Rojo"
        />
        <Card
          title="Kiteriri"
          imageSrc={iamarillo}
          audioSrc={Auamarillo}
          overlayText="Amarillo"
        />
        <Card
          title="Kamarari"
          imageSrc={imarron}
          audioSrc={Aumarron}
          overlayText="Marrón"
        />
      </div>
    </div>
  );
};

export default Colores;
