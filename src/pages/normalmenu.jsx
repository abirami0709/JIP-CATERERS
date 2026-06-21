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
  title: "Setup Items",
  icon: <Leaf className="text-green-600" />,
  items: [
    {
      name: "Water Bottle",
      image: "/images/menu/water-bottle.png",
    },
    {
      name: "Salt Powder",
      image: "/images/menu/salt-powder.png",
    },
    {
      name: "Tomato Sauce",
      image: "/images/menu/tomato-sauce.png",
    },
  ],
},
{
title: "Accompaniments & Drinks",
icon: <GlassWater className="text-blue-600" />,
items: [
  {
    name: "Boonthi Raitha",
    image: "/images/menu/boonthi-raitha.png",
  },
  {
    name: "Pepper Rasam",
    image: "/images/menu/pepper-rasam.png",
  },
  {
    name: "Butter Milk",
    image: "/images/menu/butter-milk.png",
  },
],
},
{
title: "Starters & Tiffin",
icon: <Utensils className="text-yellow-600" />,
items: [
  { name: "Dry Jamun", image: "/images/menu/gulab-jamun.png" },
  { name: "Dry Sweet", image: "/images/menu/dry-sweet.png" },
  { name: "Veg Cutlet", image: "/images/menu/veg-cutlet.png" },
  { name: "Pulka Chapathi", image: "/images/menu/pulka-chapathi.png" },
  { name: "Paneer Buji Masala", image: "/images/menu/paneer-buji-masala.png" },
  { name: "Veg Biryani", image: "/images/menu/veg-biryani.png" },
],
},
{
title: "Main Course Curries",
icon: <Soup className="text-red-600" />,
items: [
  { name: "White Rice", image: "/images/menu/white-rice.png" },
  { name: "Special Wedding Sambar", image: "/images/menu/wedding-sambar.png" },
  { name: "Special Small Onion Vatha Kuzhambu", image: "/images/menu/vatha-kuzhambu.png" },
  { name: "Poriyal - 1", image: "/images/menu/poriyal-1.png" },
  { name: "Poriyal - 2", image: "/images/menu/poriyal-2.png" },
  { name: "Kootu", image: "/images/menu/kootu.png" },
],
},{
title: "Desserts",
icon: <IceCream className="text-pink-600" />,
items: [
  { name: "Badham Payasam", image: "/images/menu/badham-payasam.png" },
  { name: "Ice Cream", image: "/images/menu/ice-cream.png" },
],
},{
title: "Crunchy Sides",
icon: <Cookie className="text-orange-600" />,
items: [
  { name: "Appalam / Fryums", image: "/images/menu/appalam.png" },
  { name: "Potato Chips", image: "/images/menu/potato-chips.png" },
  { name: "Pop Corn", image: "/images/menu/pop-corn.png" },
],
},{
title: "Final Touches",
icon: <Leaf className="text-green-700" />,
items: [
  { name: "Mango Patchadi", image: "/images/menu/mango-patchadi.png" },
],
},
];

function NormalMenu() {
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
background:
"linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
}}
>
  
  
<div className="text-center mb-12">
<h1
className="text-4xl md:text-5xl font-bold text-[#4A2E1B]"
style={{ fontFamily: "'Lora', serif" }}
>
Wedding Reception Veg Leaf Service Menu
</h1>
</div>
  <PageLogo />

  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
    {menuSections.map((section, index) => (
      <div
        key={index}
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
        loading="lazy"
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
        
      
      </div>
    ))}
  </div>
</div>

);
}

export default NormalMenu;