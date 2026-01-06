import Card from "../../components/card/card";
import bolsa from "../../assets/images/objetos/bolsa.webp";
import canasta from "../../assets/images/objetos/cansta.jpg";
import corona from "../../assets/images/objetos/corona.jpg";
import algodon from "../../assets/images/objetos/algodon.jpg";
import estera from "../../assets/images/objetos/estera.jpg";
import luna from "../../assets/images/objetos/luna.jpg";
import billete from "../../assets/images/objetos/billete.jpg";
import arco from "../../assets/images/objetos/arco.jpg";
import machete from "../../assets/images/objetos/machete.jpg";
import caramelo from "../../assets/images/objetos/caramelo.jpg";
import flecha from "../../assets/images/objetos/flecha.png";

import AuCorona from "../../audio/objetos/corona.mp3";
import AuAlgodon from "../../audio/objetos/algodon.mp3";
import AuEstera from "../../audio/objetos/esteraa.mp3";
import AuLuna from "../../audio/objetos/luna.mp3";
import Aubillete from "../../audio/familia/billete.mp3";
import Auarco from "../../audio/familia/arco.mp3";
import Aumachete from "../../audio/familia/machete.mp3";
import Auflecha from "../../audio/familia/flecha.mp3";
import Aucaramelo from "../../audio/familia/caramelo.mp3";
import Aucanasta from "../../audio/objetos/canasta.mp3";
import Aubolsa from "../../audio/objetos/bolsa.mp3";
import { motion } from "framer-motion";

const Objetos = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          OBJETOS Y OTROS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Aprende los nombres de objetos cotidianos en Ashaninka.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Card
          title="tsarato"
          imageSrc={bolsa}
          audioSrc={Aubolsa}
          overlayText="Bolsa"
        />
        <Card
          title="kantiri"
          imageSrc={canasta}
          audioSrc={Aucanasta}
          overlayText="Canasta"
        />
        <Card
          title="amatserentsi"
          imageSrc={corona}
          audioSrc={AuCorona}
          overlayText="Corona"
        />
        <Card
          title="ampeji"
          imageSrc={algodon}
          audioSrc={AuAlgodon}
          overlayText="Algodón"
        />
        <Card
          title="shitashintsi"
          imageSrc={estera}
          audioSrc={AuEstera}
          overlayText="Estera"
        />
        <Card
          title="kashiri"
          imageSrc={luna}
          audioSrc={AuLuna}
          overlayText="Luna"
        />
        <Card
          title="Kireki"
          imageSrc={billete}
          audioSrc={Aubillete}
          overlayText="Billete"
        />
        <Card
          title="Bianentsi"
          imageSrc={arco}
          audioSrc={Auarco}
          overlayText="Arco"
        />
        <Card
          title="Sabiri"
          imageSrc={machete}
          audioSrc={Aumachete}
          overlayText="Machete"
        />
        <Card
          title="CHAKOPI"
          imageSrc={flecha}
          audioSrc={Auflecha}
          overlayText="FLECHA"
        />
        <Card
          title="Chochoki"
          imageSrc={caramelo}
          audioSrc={Aucaramelo}
          overlayText="Caramelo"
        />
      </div>
    </div>
  );
};

export default Objetos;
