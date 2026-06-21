import PageLogo from "../components/pagelogo";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Star, Leaf, CheckCircle } from "lucide-react";

function CustomMenu() {
    const navigate = useNavigate();
  const [selectedMenu, setSelectedMenu] = useState("");
  const [customItems, setCustomItems] = useState("");

  const menuOptions = [
    {
      name: "Normal Menu",
      icon: <Leaf className="text-green-600" size={30} />,
      description:
        "Traditional Wedding Reception Vegetarian Leaf Service",
    },
    {
      name: "Elite Menu",
      icon: <Star className="text-yellow-500" size={30} />,
      description:
        "Enhanced Menu with Premium Tiffins, Desserts and Drinks",
    },
    {
      name: "Premium Menu",
      icon: <Crown className="text-amber-600" size={30} />,
      description:
        "Luxury Wedding Reception Package with Live Counters",
    },
  ];

  return (
    <div
  className="min-h-screen pt-28 px-6 pb-16"
  style={{
    background: "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
  }}
>
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1
            className="text-5xl font-bold text-[#4A2E1B]"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Create Your Own Menu
          </h1>

          <p 
            className="mt-4 text-[#4A2E1B] text-lg"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Select a package and customize it according to your event.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

          {menuOptions.map((menu, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              onClick={() => setSelectedMenu(menu.name)}
              className={`cursor-pointer rounded-3xl p-8 border-2
bg-white/10
backdrop-blur-2xl
shadow-[0_8px_32px_rgba(0,0,0,0.08)]
transition-all duration-500
${
  selectedMenu === menu.name
    ? "border-[#E3834F] shadow-[0_0_25px_rgba(228,131,79,0.9)] scale-[1.03]"
    : "border-[#E3834F]"
}

hover:border-[#D46F35]
hover:shadow-[0_0_25px_rgba(228,131,79,0.8)]
`}
            >

              <div className="flex justify-center mb-4">
                {menu.icon}
              </div>

              <h2 
                className="text-2xl font-bold text-center text-[#4A2E1B]"
                style={{ fontFamily: "'Lora', serif" }}
              >
                {menu.name}
              </h2>

              <p 
                className="mt-4 text-center text-[#4A2E1B]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                {menu.description}
              </p>

              {selectedMenu === menu.name && (
                <div className="mt-5 flex justify-center">
                  <CheckCircle
                    className="text-green-600"
                    size={28}
                  />
                </div>
              )}
            </motion.div>
          ))}

        </div>
        <PageLogo />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="
mt-14
bg-white/10
backdrop-blur-2xl
rounded-3xl
border-2
border-[#E3834F]
p-8
shadow-[0_8px_32px_rgba(0,0,0,0.08)]
"
        >
          <h2 
            className="text-2xl font-bold text-[#4A2E1B] mb-5"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Custom Food Requirements
          </h2>

          <textarea
            rows="6"
            value={customItems}
            onChange={(e) => setCustomItems(e.target.value)}
            placeholder="Example: Add Mini Idli, Live Dosa Counter, Extra Sweet, Special Dessert..."
            className="w-full border-2 border-[#E3834F] bg-white/20 rounded-xl p-4 text-[#4A2E1B] placeholder-[#4A2E1B]/50 focus:outline-none focus:ring-2 focus:ring-[#E3834F]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="
mt-10
bg-white/10
backdrop-blur-2xl
rounded-3xl
border-2
border-[#E3834F]
p-8
shadow-[0_8px_32px_rgba(0,0,0,0.08)]
"
        >
          <h2 
            className="text-2xl font-bold text-[#4A2E1B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Selected Package
          </h2>

          <p 
            className="text-lg text-[#4A2E1B]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            <strong>Menu Type:</strong>{" "}
            {selectedMenu || "Not Selected"}
          </p>

          <p 
            className="mt-4 text-[#4A2E1B]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            <strong>Custom Requests:</strong>
          </p>

          <p 
            className="mt-2 text-[#4A2E1B]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {customItems || "No custom requirements added yet."}
          </p>
        </motion.div>

        <div className="flex justify-center mt-10">
          
  <motion.button
  type="button"
  onClick={() => navigate("/booking")}
  whileHover={{ scale: 1.08, y: -3 }}
  whileTap={{ scale: 0.95 }}
  className="bg-[#E3834F] hover:bg-[#D46F35] text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl transition-all duration-300"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
  >
  Proceed To Booking
</motion.button>
        </div>

      </div>
    </div>
  );
}

export default CustomMenu;