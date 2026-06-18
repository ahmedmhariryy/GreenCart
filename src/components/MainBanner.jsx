import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <div className="relative">
      <img
        src={assets.main_banner_bg}
        alt="main_banner_bg"
        className="w-full hidden md:block h-full object-cover"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="main_banner_bg"
        className="w-full md:hidden h-full object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-8 md:pb-0 px-4 md:pl-18 lg:pl-24">
        <div className="w-full max-w-xs md:max-w-none">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-72 md:max-w-80 lg:max-w-[420px] leading-tight lg:leading-[1.15]">
            Freshness You Can Trust, Savings You Will Love!
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-6 font-medium w-full">
            <Link
              to={"/products"}
              className="group flex items-center justify-center gap-2 px-7 md:px-9 py-3 bg-green-500 hover:bg-green-700 transition rounded text-white cursor-pointer sm:w-auto"
            >
              Shop now
              <img
                className="md:hidden transition group-hover:translate-x-1"
                src={assets.white_arrow_icon}
                alt="arrow"
              />
            </Link>
            <Link
              to={"/products"}
              className="group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer hover:text-green-600 transition"
            >
              Explore Details
              <img
                className="transition group-hover:translate-x-1"
                src={assets.black_arrow_icon}
                alt="arrow"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
