import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation} from "react-router-dom";
import { motion } from "framer-motion";
import { Home, User, Utensils, Star, Crown, ClipboardList, Bell} from "lucide-react";

function FloatingNav() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    left: 0,
  });

  const containerRef = useRef(null);
  const btnRefs = useRef([]);

  const items = [
  { id: 0, icon: <Home size={22} />, label: "Home", path: "/" },
  { id: 1, icon: <User size={22} />, label: "Why Jip", path: "/why-jip" },
  { id: 2, icon: <Utensils size={22} />, label: "Normal", path: "/normal-menu" },
  { id: 3, icon: <Star size={22} />, label: "Elite", path: "/elite-menu" },
  { id: 4, icon: <Crown size={22} />, label: "Premium", path: "/premium-menu" },
  { id: 5, icon: <ClipboardList size={22} />, label: "Customized Menu", path: "/custom-menu" },
  { id: 6, icon: <Bell size={22} />, label: "Booking", path: "/booking" },
];
const active = items.findIndex((item) => item.path === location.pathname);

  useEffect(() => {
    const updateIndicator = () => {
      const btn = btnRefs.current[active];
      const container = containerRef.current;

      if (!btn || !container) return;

      const btnRect = btn.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      setIndicatorStyle({
        width: btnRect.width,
        left: btnRect.left - containerRect.left,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [active]);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <div
        ref={containerRef}
        className="relative flex items-center justify-between bg-[#F5E6D3] shadow-xl rounded-full px-2 py-2 border border-[#EEE6D8]"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => (btnRefs.current[index] = el)}
            onClick={() => navigate(item.path)}
            
            className={`relative z-20 flex flex-col items-center justify-center flex-1 px-3 py-2 text-sm font-medium ${
  active === index
    ? "text-white"
    : "text-[#4A2E1B]"
}`}
          >
            <div className="z-10">{item.icon}</div>
            <span className="text-xs mt-1 hidden sm:block"
              style={{ fontFamily: "'Lora', serif"}}
              >
              {item.label}
            </span>
          </button>
        ))}

        <motion.div
          animate={indicatorStyle}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
          }}
          className="absolute top-1 bottom-1 rounded-full bg-[#E3834F]"
        />
      </div>
    </div>
  );
}

export default FloatingNav;