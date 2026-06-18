import { useContext } from "react";
import { categories } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Categories = () => {
  const { navigate } = useContext(AppContext);
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Categories</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-6 mt-6">
        {categories.map((category, index) => (
          <div
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              window.scrollTo(0, 0);
            }}
            style={{ backgroundColor: category.bgColor }}
            key={index}
            className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 transform"
          >
            <div className="p-2 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300">
              <img
                src={category.image}
                className="group-hover:scale-110 transition-transform duration-300 max-w-28"
                alt={category.text}
              />
            </div>
            <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
              {category.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
