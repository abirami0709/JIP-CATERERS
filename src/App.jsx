import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import FloatingNav from "./components/floatingnav";
import SplashScreen from "./components/SplashScreen";
import ScrollToTop from "./components/ScrollToTop";

import Landing from "./pages/landing";
import WhyJip from "./pages/whyjip";
import NormalMenu from "./pages/normalmenu";
import EliteMenu from "./pages/elitemenu";
import PremiumMenu from "./pages/premiummenu";
import CustomMenu from "./pages/customizedmenu";
import Booking from "./pages/booking";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      <FloatingNav />
      <ScrollToTop />

      <div className="min-h-screen bg-[#F7F2E8]">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/why-jip" element={<WhyJip />} />
          <Route path="/normal-menu" element={<NormalMenu />} />
          <Route path="/elite-menu" element={<EliteMenu />} />
          <Route path="/premium-menu" element={<PremiumMenu />} />
          <Route path="/custom-menu" element={<CustomMenu />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </div>
    </>
  );
}

export default App;