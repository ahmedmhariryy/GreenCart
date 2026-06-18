import { FaExclamationTriangle } from "react-icons/fa"; // Import an icon from react-icons
import { useNavigate } from "react-router-dom"; // For navigation

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen border-t text-center p-6">
      {/* Icon */}
      <FaExclamationTriangle className="text-6xl text-yellow-500 mb-4" />

      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        404 - Page Not Found
      </h1>

      {/* Description */}
      <p className="text-lg text-gray-600 mb-8">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>

      {/* Button to go back home */}
      <button
        onClick={() => navigate("/")} // Redirect to the home page
        className="
          bg-blue-500
          text-white
          font-semibold
          py-2 px-6
          rounded-lg
          hover:bg-blue-600
          transition-colors
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        "
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
