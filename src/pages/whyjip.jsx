import PageLogo from "../components/pagelogo";
import { motion } from "framer-motion";

const features = [
  {
    title: "Traditional Banana Leaf Service",
    description:
      "Authentic South Indian vegetarian dining experience served in the traditional banana leaf style.",
    image: "/images/banana-leaf.jpg",
  },
  {
    title: "Quality Vegetarian Food",
    description:
      "Fresh ingredients, hygienic preparation, and rich traditional flavors for every event.",
    image: "/images/vegetarian-food.jpg",
  },
  {
    title: "Wedding & Reception Specialists",
    description:
      "Extensive experience catering weddings, receptions, engagements, and family celebrations.",
    image: "/images/wedding-specialist.jpg",
  },
  {
    title: "Professional Service Team",
    description:
      "Well-trained staff ensuring smooth food service and guest satisfaction.",
    image: "/images/service-team.jpg",
  },
  {
    title: "Customizable Menus",
    description:
      "Choose from Normal, Elite, Premium, or completely customized catering packages.",
    image: "/images/custom-menu.jpg",
  },
  {
    title: "Trusted by Families",
    description:
      "Building long-term relationships through quality food and reliable service.",
    image: "/images/trusted-family.jpg",
  },
];

function WhyJip() {
  return (
    <div
  className="min-h-screen pt-28 pb-20 px-6"
  style={{
    background: "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
  }}
>
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span 
            className="inline-block px-4 py-2 rounded-full bg-[#F7D7C2]  text-[#E3834F] font-medium mb-4"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Why Choose Jip Caterers?
          </span>

          <h1
            className="text-5xl md:text-6xl font-bold text-[#4A2E1B]"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Excellence in Every Celebration
          </h1>

          <p 
            className="mt-6 text-lg text-base text-[#4A2E1B] max-w-3xl mx-auto"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            We combine authentic South Indian traditions, quality ingredients,
            and professional hospitality to make every event memorable.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl shadow-2xl border-4 border-[#E3834F] p-5 transition-all duration-300 hover:border-[#D46F35] hover:shadow-orange-300/50 hover:shadow-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover rounded-2xl mb-5"
              />

              <h2 
                className="text-xl font-bold mb-3 text-[#4A2E1B]"
                style={{ fontFamily: "'Lora', serif" }}
              >
                {item.title}
              </h2>

              <p 
                className="leading-relaxed text-[#4A2E1B]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
        <PageLogo />

        <motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
 className="mt-16 bg-[#F7D7C2] text-[#4A2E1B] rounded-3xl p-10 text-center shadow-xl border-2 border-[#E3834F]"
  ><motion.h2
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ staggerChildren: 0.05 }}
  className="text-3xl font-bold mb-4 text-[#4A2E1B]"
  style={{ fontFamily: "'Lora', serif" }}
>
  {"Creating Memorable Wedding Experiences"
    .split("")
    .map((char, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
      >
        {char}
      </motion.span>
    ))}
</motion.h2>

          <p 
            className="text-lg opacity-90"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
           • Traditinal Catering • premium Service • Fresh Ingredients • Trusted Hospitality         </p>
        </motion.div>

      </div>
    </div>
  );
}

export default WhyJip;