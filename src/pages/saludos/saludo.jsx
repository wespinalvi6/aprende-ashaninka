import Card from "../../components/card/card";
import Hola from "../../audio/saludos/hola.mp3";
import BuenosDias from "../../audio/saludos/buenos-dias.mp3";
import BuenosNoches from "../../audio/saludos/buenas-noches.mp3";
import BuenosTardes from "../../audio/saludos/buenas-tardes.mp3";
import { motion } from "framer-motion";

const Saludossss = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-secondary-900"
        >
          BETSATANTSI - SALUDOS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-secondary-500 text-lg"
        >
          Aprende las formas comunes de saludar en Ashaninka.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Card
          title="KITAITERI"
          imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Morning%2C_just_after_sunrise%2C_Namibia.jpg/640px-Morning%2C_just_after_sunrise%2C_Namibia.jpg"
          audioSrc={BuenosDias}
          overlayText="Buenos días"
        />
        <Card
          title="Shabiniji"
          imageSrc="https://escribir.pro/wp-content/uploads/2022/05/mediodia-medio-dia.jpg"
          audioSrc={BuenosTardes}
          overlayText="Buenas tardes"
        />
        <Card
          title="Tsiteniri"
          imageSrc="https://youtalkonline.com/wp-content/uploads/18-expresiones-para-referirse-a-la-noche-en-ingle%CC%81s_.jpg"
          audioSrc={BuenosNoches}
          overlayText="Buenas noches"
        />
        <Card
          title="Ari"
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9bxZJ-_7Zucu1JsRNIOkr78C3iZOiqSTXaA&s"
          audioSrc={Hola}
          overlayText="Hola"
        />
      </div>
    </div>
  );
};

export default Saludossss;
