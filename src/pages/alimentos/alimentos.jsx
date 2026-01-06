import Card from "../../components/card/card";
import Izapallo from "../../assets/images/alimentos/zapallo.jpg";
import Imani from "../../assets/images/alimentos/mani.jpg";
import Ipapaya from "../../assets/images/alimentos/papaya.jpg";
import Iplatano from "../../assets/images/alimentos/platano.jpg";
import Icacao from "../../assets/images/alimentos/cacao.jpg";
import Ikafe from "../../assets/images/alimentos/kafe.jpg";
import yuca from "../../assets/images/objetos/yuca.jpg";
import camote from "../../assets/images/objetos/camote.jpg";

import AuCamote from "../../audio/objetos/camote.mp3";
import Auzapallo from "../../audio/familia/zapallo.mp3";
import Aumani from "../../audio/familia/mani.mp3";
import Aupapaya from "../../audio/familia/papaya.mp3";
import Auplatano from "../../audio/familia/platano.mp3";
import Aucacao from "../../audio/familia/cacao.mp3";
import Auyuca from "../../audio/objetos/yuca.mp3";
import Aucafe from "../../audio/familia/cafe.mp3";
import { motion } from "framer-motion";

const Alimentos = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          OYAARONTSI - ALIMENTOS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Aprende los nombres de los alimentos típicos en Ashaninka.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Card
          title="Kemi"
          imageSrc={Izapallo}
          audioSrc={Auzapallo}
          overlayText="Zapallo"
        />
        <Card
          title="INKI"
          imageSrc={Imani}
          audioSrc={Aumani}
          overlayText="MANI"
        />
        <Card
          title="MAPOCHA"
          imageSrc={Ipapaya}
          audioSrc={Aupapaya}
          overlayText="PAPAYA"
        />
        <Card
          title="PARENTI"
          imageSrc={Iplatano}
          audioSrc={Auplatano}
          overlayText="PLÁTANO"
        />
        <Card
          title="KEMITO"
          imageSrc={Icacao}
          audioSrc={Aucacao}
          overlayText="CACAO"
        />
        <Card
          title="kaniri"
          imageSrc={yuca}
          audioSrc={Auyuca}
          overlayText="yuca"
        />
        <Card
          title="koricha"
          imageSrc={camote}
          audioSrc={AuCamote}
          overlayText="Camote"
        />
        <Card
          title="KAJE"
          imageSrc={Ikafe}
          audioSrc={Aucafe}
          overlayText="CAFÉ"
        />
      </div>
    </div>
  );
};

export default Alimentos;
