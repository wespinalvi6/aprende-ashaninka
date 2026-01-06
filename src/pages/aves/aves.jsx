import Card from "../../components/card/card";
import Autukan from "../../audio/aves/tucan.mp3";
import Auperdiz from "../../audio/aves/perdiz.mp3";
import Aupava from "../../audio/aves/pava.mp3";
import Auloro from "../../audio/aves/loro.mp3";
import Aupikaflor from "../../audio/aves/picaflor.mp3";
import Aupaloma from "../../audio/aves/paloma.mp3";
import Aumorcielago from "../../audio/aves/morcielago.mp3";

import PAVAMONTE from "../../assets/images/aves/PAVA-MONTE.png";
import Perdiz from "../../assets/images/aves/Perdiz.png";
import loro from "../../assets/images/aves/loro.jpg";
import picaflor from "../../assets/images/aves/picaflor.jpg";
import tukan from "../../assets/images/aves/tukan.jpg";
import paloma from "../../assets/images/aves/paloma.jpg";
import morcielago from "../../assets/images/aves/morcielago.jpg";
import { motion } from "framer-motion";

const Aves = () => {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          TSIMERIPE - AVES
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Descubre las aves de la región en Ashaninka.
        </motion.p>
      </header>

      <section className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Card
            title="Chorito"
            imageSrc={loro}
            audioSrc={Auloro}
            overlayText="Loro"
          />
          <Card
            title="Tsonkiri"
            imageSrc={picaflor}
            audioSrc={Aupikaflor}
            overlayText="Picaflor"
          />
          <Card
            title="Opempe"
            imageSrc={tukan}
            audioSrc={Autukan}
            overlayText="Tucán"
          />
          <Card
            title="Sankati"
            imageSrc={PAVAMONTE}
            audioSrc={Aupava}
            overlayText="Pava del monte"
          />
          <Card
            title="Patsiri"
            imageSrc={Perdiz}
            audioSrc={Auperdiz}
            overlayText="Perdiz"
          />
          <Card
            title="Shironi"
            imageSrc={paloma}
            audioSrc={Aupaloma}
            overlayText="Paloma"
          />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <h2 className="text-xl font-semibold text-secondary-700">Mamíferos voladores</h2>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="flex justify-center">
          <Card
            title="Pijiri"
            imageSrc={morcielago}
            audioSrc={Aumorcielago}
            overlayText="Murciélago"
          />
        </div>
      </section>
    </div>
  );
};

export default Aves;
