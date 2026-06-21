import splash from "../assets/splash.png";
import { motion } from "framer-motion";

function SplashScreen() {
  return (
   <div
  className="fixed inset-0 z-[99999] flex items-center justify-center"
  style={{
    background:
      "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
  }}
>
      <motion.img
        src={splash}
        alt="JIP Caterers"
        className="w-[450px] md:w-[700px]"

        initial={{
          opacity: 0,
          scale: 0.6,
        }}

        animate={{
          opacity: 1,
          scale: [0.6, 1, 1.08, 1],
          filter: [
            "drop-shadow(0 0 0px #D4AF37)",
            "drop-shadow(0 0 15px #D4AF37)",
            "drop-shadow(0 0 35px #D4AF37)",
            "drop-shadow(0 0 15px #D4AF37)",
          ],
        }}

        transition={{
          duration: 2.8,
          times: [0, 0.4, 0.7, 1],
          ease: "easeInOut",
        }}
      />

    </div>
  );
}

export default SplashScreen;