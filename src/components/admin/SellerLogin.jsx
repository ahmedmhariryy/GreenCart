import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import {
  FaUserShield,
  FaLock,
  FaEnvelope,
  FaSignInAlt,
  FaUserPlus,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (isRegistering && !name) newErrors.name = "Name is required";

    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Email is invalid";

    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (isRegistering && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (isRegistering) {
        toast.success("Registration successful! Please login.");
        setIsRegistering(false);
      } else {
        setIsSeller(true);
        toast.success("Login successful! Redirecting...");
      }
    } catch (error) {
      toast.error(
        isRegistering
          ? "Registration failed"
          : "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller, navigate]);

  return (
    !isSeller && (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <form
          onSubmit={onSubmitHandler}
          className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-md transition-all duration-300 border border-green-100"
        >
          <div className="flex items-center justify-center mb-6 md:mb-8">
            <FaUserShield className="text-green-600 text-3xl md:text-4xl mr-3" />
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              {isRegistering ? "Seller Registration" : "Seller Login"}
            </h1>
          </div>

          {isRegistering && (
            <div className="mb-4 md:mb-6">
              <label
                htmlFor="name"
                className="block text-gray-700 mb-2 text-sm md:text-base font-medium"
              >
                Full Name
              </label>
              <div
                className={`relative flex items-center border rounded-lg ${
                  errors.name
                    ? "border-red-500"
                    : "border-gray-300 focus-within:border-green-500"
                }`}
              >
                <FaUserPlus className="ml-3 text-gray-400" />
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full py-2 md:py-3 px-4 pl-10 bg-transparent outline-none text-sm md:text-base"
                  placeholder="Ibrahim Awiby"
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>
          )}

          <div className="mb-4 md:mb-6">
            <label
              htmlFor="email"
              className="block text-gray-700 mb-2 text-sm md:text-base font-medium"
            >
              Email Address
            </label>
            <div
              className={`relative flex items-center border rounded-lg ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300 focus-within:border-green-500"
              }`}
            >
              <FaEnvelope className="ml-3 text-gray-400" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-2 md:py-3 px-4 pl-10 bg-transparent outline-none text-sm md:text-base"
                placeholder="your@email.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div className="mb-4 md:mb-6">
            <label
              htmlFor="password"
              className="block text-gray-700 mb-2 text-sm md:text-base font-medium"
            >
              Password
            </label>
            <div
              className={`relative flex items-center border rounded-lg ${
                errors.password
                  ? "border-red-500"
                  : "border-gray-300 focus-within:border-green-500"
              }`}
            >
              <FaLock className="ml-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-2 md:py-3 px-4 pl-10 pr-10 bg-transparent outline-none text-sm md:text-base"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-400 hover:text-green-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {isRegistering && (
            <div className="mb-4 md:mb-6">
              <label
                htmlFor="confirmPassword"
                className="block text-gray-700 mb-2 text-sm md:text-base font-medium"
              >
                Confirm Password
              </label>
              <div
                className={`relative flex items-center border rounded-lg ${
                  errors.confirmPassword
                    ? "border-red-500"
                    : "border-gray-300 focus-within:border-green-500"
                }`}
              >
                <FaLock className="ml-3 text-gray-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full py-2 md:py-3 px-4 pl-10 pr-10 bg-transparent outline-none text-sm md:text-base"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 text-gray-400 hover:text-green-600"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {!isRegistering && (
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 block text-xs md:text-sm text-gray-700"
                >
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="text-xs md:text-sm text-green-600 hover:text-green-500"
              >
                Forgot password?
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 md:py-3 px-4 rounded-lg bg-green-600 text-white font-semibold flex items-center justify-center text-sm md:text-base ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-green-700"
            }`}
          >
            {loading ? (
              "Processing..."
            ) : (
              <>
                {isRegistering ? (
                  <FaUserPlus className="mr-2" />
                ) : (
                  <FaSignInAlt className="mr-2" />
                )}
                {isRegistering ? "Register" : "Sign In"}
              </>
            )}
          </button>

          <p className="mt-4 md:mt-6 text-center text-xs md:text-sm text-gray-600">
            {isRegistering
              ? "Already have an account?"
              : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-green-600 hover:text-green-500 font-medium"
            >
              {isRegistering ? "Login here" : "Register here"}
            </button>
          </p>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
