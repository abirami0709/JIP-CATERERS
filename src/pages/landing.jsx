import logo1 from "../assets/logo1.png";
import foodPlatter from "../assets/food-platter.png";
import { motion } from "framer-motion"; 
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const [showMenus, setShowMenus] = useState(false);
  const navigate = useNavigate();

  return (
    <div
  className="relative min-h-screen pt-24 overflow-hidden flex items-center"
    
  style={{
    background: "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
  }}
>
  <div
  className="absolute top-16 -right-2 lg:-top-8  lg:-left-4 lg:right-auto z-20"
  
>
  <img
    src={logo1}
    alt="JIP Caterers"
    className="w-28 sm:w-28 md:w-28 lg:w-[300px]"
    />
    </div>


      {/* Main Container */}
      <section className="w-full max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* LEFT SIDE - CONTENT AREA */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center z-10"
          >
            
            
            <h1
              className="text-5xl lg:text-7xl font-extrabold text-[#234927] tracking-tight"
              style={{ fontFamily: "Outfit" }}
            >
              Authentic
            </h1>

            <h2
              className="text-5xl lg:text-6xl font-bold text-[#B88E2F] mt-2"
              style={{ fontFamily: "Outfit" }}
            >
              South Indian Catering
            </h2>

            <p className="mt-6 text-xl text-[#234927] font-medium max-w-md">
              Tradition in Every Leaf Serving Experience
            </p>

            <p className="mt-3 text-lg text-[#666666]">
              Weddings ♦ Events ♦ Celebrations
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button
  onClick={() => setShowMenus(!showMenus)}
  className="bg-[#234927] hover:bg-[#1b381e] text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-md"
>
  View Menu
</button>

              <button
                onClick={() => navigate("/booking")}
                className="bg-[#B88E2F] hover:bg-[#9e7a28] text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-md"
              >
                Book Now
              </button>

              <button
                onClick={() => navigate("/custom-menu")}
                className="bg-[#122B15] hover:bg-[#0b1a0d] text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-md"
              >
                Customize Menu
              </button>
            </div>

            {/* Dropdown Menus Layout */}
            {showMenus && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 grid sm:grid-cols-2 gap-4 max-w-xl"
              >
                <div
                  onClick={() => navigate("/normal-menu")}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-300 hover:border-yellow-500 hover:shadow-xl cursor-pointer font-medium"
                >
                  Normal Menu
                </div>

                <div
                  onClick={() => navigate("/elite-menu")}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-300 hover:border-orange-500 hover:shadow-xl cursor-pointer font-medium"
                >
                  Elite Menu
                </div>

                <div
                  onClick={() => navigate("/premium-menu")}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-300 hover:border-amber-500 hover:shadow-xl cursor-pointer font-medium"
                >
                  Premium Menu
                </div>

                <div
                  onClick={() => navigate("/custom-menu")}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-300 hover:border-purple-500 hover:shadow-xl cursor-pointer font-medium"
                >
                  Customized Menu
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* RIGHT SIDE - FLOATING IMAGE (Exact layout matching the reference) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute -right-40 -bottom-30 hidden lg:flex justify-end items-end pointer-events-none w-[80%] h-full"
          >
            <motion.img
              src={foodPlatter}
              alt="South Indian Catering"
              className="w-[1000px] max-w-none -translate-x-[10%] -translate-y-[3%] select-none"
              animate={{ rotate: [-4, 4, -4]}}
              transition={{duration:8, repeat: Infinity,ease:"linear",}}            />
        </motion.div>

          {/* Fallback image wrapper for mobile/tablet screen widths */}
          <div className="block lg:hidden mt-8 w-full flex justify-center">
  <motion.img
    src={foodPlatter}
    alt="South Indian Catering"
    className="w-full max-w-md object-contain"
    animate={{
      rotate: [-4, 4, -4],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "linear",
    }}
  />
</div>

        </div>
      </section>
    </div>
  );
}

export default Landing;