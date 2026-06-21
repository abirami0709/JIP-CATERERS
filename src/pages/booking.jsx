import PageLogo from "../components/pagelogo";
import { useState } from "react";
import { motion } from "framer-motion";
import {TypeAnimation } from "react-type-animation";
import {
  Calendar,
  MapPin,
  Users,
  Phone,
  User,
  MessageSquare,
} from "lucide-react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    eventType: "",
    eventDate: "",
    location: "",
    guests: "",
    menuType: "",
    foodItems: "",
    requirements: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendWhatsApp = () => {
  setSending(true);

  const message = `
🌿 JIP CATERERS BOOKING ENQUIRY

👤 Customer Name:
${formData.name}

📞 Mobile Number:
${formData.mobile}

🎉 Event Type:
${formData.eventType}

📅 Event Date:
${formData.eventDate}

📍 Event Location:
${formData.location}

👥 Number of Guests:
${formData.guests}

🍽 Selected Menu Type:
${formData.menuType}

🥗 Required Food Items:
${formData.foodItems}

📝 Additional Requirements:
${formData.requirements}
`;

  const url = `https://wa.me/919092881813?text=${encodeURIComponent(message)}`;

  setTimeout(() => {
    window.open(url, "_blank");
    setSending(false);
  }, 1500);
};

  return (

  <div
    className="min-h-screen pt-28 px-6 pb-16"
    style={{
      background:
        "linear-gradient(to bottom, #FFD1A9 0%, #E8DEC9 50%, #FFD1A9 100%)",
    }}
  >
    <PageLogo />
    
    <div className="max-w-5xl mx-auto">  
      
      <motion.div
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center mb-12"
  >
    <TypeAnimation
  sequence={[
    "Book Your Event",
    2000,
    "Reserve Your Catering",
    2000,
    "Plan Your Celebration",
    2000,
  ]}
  wrapper="h1"
  speed={50}
  repeat={Infinity}
  className="text-5xl font-bold text-[#4A2E1B]"
  style={{ fontFamily: "'Lora',serif"}}
/>

    <p
  className="mt-4 text-[#4A2E1B] text-lg"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
      Tell us your requirements and we'll prepare the perfect menu.
    </p>
  </motion.div>

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="
    bg-white/10
    backdrop-blur-2xl
    rounded-3xl
    border-2
    border-[#E3834F]
    p-8
    shadow-[0_8px_32px_rgba(0,0,0,0.08)]
    "
  >
    <div className="grid md:grid-cols-2 gap-6">

      <div>
        <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Customer Name
        </label>

        <input
          type="text"
          name="name"
          onChange={handleChange}
          placeholder="Enter your name"
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        />
      </div>
      

      <div>
        <label
  
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Mobile Number
        </label>

        <input
          type="tel"
          name="mobile"
          onChange={handleChange}
          placeholder="Enter mobile number"
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        />
      </div>

      <div>
       <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Event Type
        </label>

        <select
          name="eventType"
          onChange={handleChange}
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        >
          <option value="">Select Event</option>
          <option>Wedding</option>
          <option>Reception</option>
          <option>Engagement</option>
          <option>Birthday</option>
          <option>Corporate Event</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Event Date
        </label>

        <input
          type="date"
          name="eventDate"
          onChange={handleChange}
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        />
      </div>

      <div>
        <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Event Location
        </label>

        <input
          type="text"
          name="location"
          onChange={handleChange}
          placeholder="Enter location"
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        />
      </div>

      <div>
        <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
          Number of Guests
        </label>

        <input
          type="number"
          name="guests"
          onChange={handleChange}
          placeholder="Guests count"
          className="
          w-full mt-2 p-3
          bg-white/20
          border-2 border-[#E3834F]
          rounded-xl
          focus:outline-none
          focus:border-[#D46F35]
          focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
          "
        />
      </div>
    </div>

    <div className="mt-6">
      <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
        Selected Menu Type
      </label>

      <select
        name="menuType"
        onChange={handleChange}
        className="
        w-full mt-2 p-3
        bg-white/20
        border-2 border-[#E3834F]
        rounded-xl
        focus:outline-none
        focus:border-[#D46F35]
        focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
        "
      >
        <option value="">Select Menu</option>
        <option>Normal Menu</option>
        <option>Elite Menu</option>
        <option>Premium Menu</option>
        <option>Customized Menu</option>
      </select>
    </div>

    <div className="mt-6">
      <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
        Required Food Items / Custom Menu
      </label>

      <textarea
        rows="4"
        name="foodItems"
        onChange={handleChange}
        placeholder="Mention required dishes..."
        className="
        w-full mt-2 p-3
        bg-white/20
        border-2 border-[#E3834F]
        rounded-xl
        focus:outline-none
        focus:border-[#D46F35]
        focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
        "
      />
    </div>

    <div className="mt-6">
      <label
  className="font-medium text-[#4A2E1B]"
  style={{ fontFamily: "'Open Sans', sans-serif" }}
>
        Additional Requirements
      </label>

      <textarea
        rows="4"
        name="requirements"
        onChange={handleChange}
        placeholder="Any special arrangements?"
        className="
        w-full mt-2 p-3
        bg-white/20
        border-2 border-[#E3834F]
        rounded-xl
        focus:outline-none
        focus:border-[#D46F35]
        focus:shadow-[0_0_20px_rgba(228,131,79,0.6)]
        "
      />
    </div>

    <div className="mt-8 text-center">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={sendWhatsApp}
        className="
        bg-[#E3834F]
        hover:bg-[#D46F35]
        text-white
        px-10
        py-4
        rounded-full
        text-lg
        font-semibold
        shadow-xl
        "
      >
        Send Enquiry on WhatsApp
      </motion.button>
    </div>
  </motion.div>

  
  <motion.footer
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
  text-center
  "
>
  <h2 className="text-3xl font-bold text-[#4A2E1B]"
    style={{ fontFamily: "'Lora', serif"}}
    >
    JIP Caterers
  </h2>

  <p className="mt-4 text-[#4A2E1B]">
    Authentic South Indian Catering Services for
    Weddings, Receptions, Engagements, Birthday Parties,
    Corporate Events and Special Celebrations.
  </p>

  <div className="mt-5 space-y-2">
    <p className="font-semibold text-[#D46F35]">
      📞 9092881813
    </p>

    <p className="font-semibold text-[#D46F35]">
      📞 9551613736
    </p>
  </div>

  <div className="mt-6">
    <a
      href="https://wa.me/919092881813"
      target="_blank"
      rel="noopener noreferrer"
      className="
      inline-block
      bg-[#25D366]
      hover:bg-[#20ba5a]
      text-white
      px-8
      py-3
      rounded-full
      font-semibold
      shadow-lg
      transition-all duration-300
      "
    >
      WhatsApp Us
    </a>
  </div>

  <div className="mt-6 border-t border-[#E3834F] pt-4">
    <p className="text-sm text-gray-600">
      © 2026 JIP Caterers. All Rights Reserved.
    </p>
  </div>
</motion.footer>

</div>

  </div>
);
}

export default Booking;