import PageLogo from "../components/pagelogo";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Utensils,
  Soup,
  IceCream,
  Cookie,
  GlassWater,
} from "lucide-react";

const menuSections = [
{
title: "Welcome Drinks",
icon: <GlassWater className="text-blue-600" />,
items: [
{ name: "Badam Milk", image: "/images/menu/badam-milk.png" },
{ name: "Fresh Fruit Juice (Water Melon)", image: "/images/menu/fresh-fruit-juice.png" },
{ name: "Rose Milk", image: "/images/menu/rose-milk.png" },
],
},

{
title: "Desserts",
icon: <IceCream className="text-pink-600" />,
items: [
{ name: "Malai Roll", image: "/images/menu/malai-roll.png" },
{ name: "Gulab Jamun", image: "/images/menu/gulab-jamun.png" },
{ name: "Payasam (Semiya / Badam / Palada)", image: "/images/menu/payasam.png" },
],
},

{
title: "Starters",
icon: <Utensils className="text-yellow-600" />,
items: [
{ name: "Veg Cutlet", image: "/images/menu/veg-cutlet.png" },
{ name: "Gobi Manchurian (Dry)", image: "/images/menu/gobi-manchurian.png" },
],
},

{
title: "Indian Breads",
icon: <Leaf className="text-green-600" />,
items: [
{ name: "Chapati / Phulka", image: "/images/menu/pulka-chapathi.png" },
{ name: "Poori (with Potato Masala)", image: "/images/menu/poori.png" },
{ name: "Paneer Butter Masala", image: "/images/menu/paneer-butter-masala.png" },
],
},

{
title: "Special Items",
icon: <Soup className="text-red-600" />,
items: [
{ name: "Vegetable Biryani / Pulav", image: "/images/menu/veg-biryani.png" },
{ name: "Onion Raitha", image: "/images/menu/onion-raitha.png" },
],
},

{
title: "Main Course",
icon: <Soup className="text-red-700" />,
items: [
{ name: "Salt", image: "/images/menu/salt-powder.png" },
{ name: "Pickle (Mango / Lemon)", image: "/images/menu/pickle.png" },
{ name: "Banana", image: "/images/menu/banana.png" },
{ name: "Sugar / Kalkandu", image: "/images/menu/sugar.png" },
{ name: "White Rice", image: "/images/menu/white-rice.png" },
{ name: "Rasam (Pepper / Mysore Rasam)", image: "/images/menu/pepper-rasam.png" },
{ name: "Mor Kuzhambu / Kootu", image: "/images/menu/mor-kuzhambu.png" },
{ name: "Avial (Kerala Style)", image: "/images/menu/avial.png" },
{ name: "Poriyal (Beans / Carrot)", image: "/images/menu/poriyal.png" },
{ name: "Potato Roast (Crispy)", image: "/images/menu/potato-roast.png" },
],
},

{
title: "Crunch Items",
icon: <Cookie className="text-orange-600" />,
items: [
{ name: "Appalam", image: "/images/menu/appalam.png" },
{ name: "Vadam", image: "/images/menu/vadam.png" },
],
},

{
title: "Additional Features",
icon: <Leaf className="text-green-700" />,
items: [
{ name: "Live Dosa Counter", image: "/images/menu/live-dosa-counter.png" },
{ name: "Fruit Salad with Ice Cream", image: "/images/menu/fruit-salad-ice-cream.png" },
],
},
];
function PremiumMenu() {
  useEffect(() => {
const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {
  setTimeout(() => {
    card.classList.add("visible");
  }, index * 150);
});

}, []);
  
  return (
    <div
  className="min-h-screen pt-28 px-6 pb-16"
  style={{
    background: "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
  }}
>
      <div className="text-center mb-12">
        <h1
          className="text-4xl md:text-5xl font-bold text-[#4A2E1B]"
          style={{ fontFamily: "'Lora', serif" }}
        >
          Wedding Reception Premium Veg Leaf Service Menu
        </h1>
      </div>
      <PageLogo />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {menuSections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{
              y: -5,
              scale: 1.02,
            }}
             className="
card
bg-white/10
backdrop-blur-2xl
rounded-3xl
border-2
border-[#E3834F]
p-6
shadow-[0_8px_32px_rgba(0,0,0,0.08)]
transition-all
duration-500
hover:-translate-y-3
hover:scale-[1.03]
hover:border-[#D46F35]
hover:shadow-[0_15px_35px_rgba(228,131,79,0.35)]

"
>
            <div className="flex items-center gap-3 mb-4">
              {section.icon}

              <h2 
                className="text-xl font-semibold text-[#4A2E1B]"
                style={{ fontFamily: "'Lora', serif" }}
              >
                {section.title}
              </h2>
            </div>

            <div className="space-y-3">
  {section.items.map((item, idx) => (
    <motion.div
      key={idx}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        delay: idx * 0.5,
      }}
      className="flex items-center gap-4 border-b border-white/20 pb-3"
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-14 h-14 rounded-xl object-cover shadow-md hover:scale-110 transition-all duration-300"
      />

      <span 
        className="text-[#4A2E1B] font-medium"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        {item.name}
      </span>
    </motion.div>
  ))}
</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default PremiumMenu;