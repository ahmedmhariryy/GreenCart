import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    searchQuery,
    getCartItemCount,
  } = useContext(AppContext);

  const logout = async () => {
    setUser(null);
    navigate("/");
  };

  useEffect(() => {
    if (searchQuery) {
      navigate("/products");
    }
  }, [searchQuery]);
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <NavLink to={"/"} onClick={() => setOpen(false)}>
        <img className="h-9" src={assets.logo} alt="logo" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `px-4 py-2 transition-colors duration-200 ease-in-out ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-600 hover:text-green-500"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to={"/products"}
          className={({ isActive }) =>
            `px-4 py-2 transition-colors duration-200 ease-in-out ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-600 hover:text-green-500"
            }`
          }
        >
          All Products
        </NavLink>

        <NavLink
          to={"/contact"}
          className={({ isActive }) =>
            `px-4 py-2 transition-colors duration-200 ease-in-out ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-600 hover:text-green-500"
            }`
          }
        >
          Contact
        </NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            value={searchQuery}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="search_icon" className="w-4 h-4" />
        </div>

        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <img
            src={assets.nav_cart_icon}
            alt="cart_icon"
            className="w-6 opacity-80"
          />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-green-500 w-[18px] h-[18px] rounded-full">
            {getCartItemCount()}
          </button>
        </div>

        {!user ? (
          <button
            onClick={() => setShowUserLogin(true)}
            className="cursor-pointer px-8 py-2 bg-green-500 hover:bg-green-600 transition text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <div className="relative group">
            <img src={assets.profile_icon} className="w-10" alt="" />
            <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-200 py-2.5 w-40 rounded-md text-sm z-40">
              <li
                onClick={() => navigate("/my-orders")}
                className="p-1.5 pl-3 hover:bg-green-500 hover:text-white cursor-pointer"
              >
                My Orders
              </li>
              <li
                onClick={logout}
                className="p-1.5 pl-3 hover:bg-green-500 hover:text-white cursor-pointer"
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6 sm:hidden">
        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <img
            src={assets.nav_cart_icon}
            alt="cart_icon"
            className="w-6 opacity-80"
          />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-green-500 w-[18px] h-[18px] rounded-full">
            {getCartItemCount()}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className=""
        >
          {/* Menu Icon SVG */}
          <img src={assets.menu_icon} alt="menu_icon" />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-[60px] left-0 w-full bg-white shadow-lg py-2 flex flex-col md:hidden z-50 animate-fadeIn">
          <NavLink
            onClick={() => setOpen(false)}
            to={"/"}
            className={({ isActive }) =>
              `w-full px-5 py-3.5 transition-all duration-200 border-b border-gray-100 ${
                isActive
                  ? "bg-green-50 text-green-600 font-medium"
                  : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            onClick={() => setOpen(false)}
            to={"/products"}
            className={({ isActive }) =>
              `w-full px-5 py-3.5 transition-all duration-200 border-b border-gray-100 ${
                isActive
                  ? "bg-green-50 text-green-600 font-medium"
                  : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
              }`
            }
          >
            All Products
          </NavLink>

          {user && (
            <NavLink
              onClick={() => setOpen(false)}
              to={"/my-orders"}
              className={({ isActive }) =>
                `w-full px-5 py-3.5 transition-all duration-200 border-b border-gray-100 ${
                  isActive
                    ? "bg-green-50 text-green-600 font-medium"
                    : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                }`
              }
            >
              My Orders
            </NavLink>
          )}

          <NavLink
            onClick={() => setOpen(false)}
            to={"/contact"}
            className={({ isActive }) =>
              `w-full px-5 py-3.5 transition-all duration-200 border-b border-gray-100 ${
                isActive
                  ? "bg-green-50 text-green-600 font-medium"
                  : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
              }`
            }
          >
            Contact
          </NavLink>

          <div className="w-full border-t border-gray-200 px-5 py-3">
            {!user ? (
              <button
                onClick={() => {
                  setShowUserLogin(true);
                  setOpen(false);
                }}
                className="w-full py-3 bg-green-500 hover:bg-green-600 transition-colors duration-200 text-white rounded-md text-sm font-medium flex items-center justify-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
                Login / Register
              </button>
            ) : (
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="w-full py-3 bg-red-500 hover:bg-red-600 transition-colors duration-200 text-white rounded-md text-sm font-medium flex items-center justify-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
                    clipRule="evenodd"
                  />
                </svg>
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
