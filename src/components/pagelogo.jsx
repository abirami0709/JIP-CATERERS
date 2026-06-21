import logo1 from "../assets/logo1.png";

function PageLogo() {
  return (
    <div className="absolute top-16 -right-2 lg:-top-8 lg:-left-4 lg:right-auto z-20">
      <img
        src={logo1}
        alt="JIP Caterers"
        className="w-28 sm:w-28 md:w-24 lg:w-[300px]"
      />
    </div>
  );
}

export default PageLogo;