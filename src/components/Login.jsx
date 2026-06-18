import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import {
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaLock,
  FaTimes,
} from "react-icons/fa";

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { setShowUserLogin, setUser } = useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setUser({
      email: "ibrabasm4456@gmail.com",
      name: "Ibrahim Hassan",
    });
    setShowUserLogin(false);
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col gap-5 w-full max-w-md p-8 rounded-xl shadow-2xl border border-gray-200 bg-white m-4"
      >
        <button
          type="button"
          onClick={() => setShowUserLogin(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FaTimes size={20} />
        </button>

        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-gray-800">
            <span className="text-green-500">User</span>{" "}
            {state === "login" ? "Login" : "Sign Up"}
          </h2>
          <p className="text-gray-500 mt-2">
            {state === "login" ? "Welcome back!" : "Join our community"}
          </p>
        </div>

        {state === "register" && (
          <div className="w-full space-y-1">
            <label className="text-gray-700 flex items-center gap-2">
              <FaUser className="text-green-500" />
              Full Name
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter your name"
              className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full space-y-1">
          <label className="text-gray-700 flex items-center gap-2">
            <FaEnvelope className="text-green-500" />
            Email
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Enter your email"
            className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            type="email"
            required
          />
        </div>

        <div className="w-full space-y-1">
          <label className="text-gray-700 flex items-center gap-2">
            <FaLock className="text-green-500" />
            Password
          </label>
          <div className="relative">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Enter your password"
              className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all pr-10"
              type={showPassword ? "text" : "password"}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <div className="flex justify-center text-sm text-gray-600">
          {state === "register" ? (
            <p>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setState("login")}
                className="text-green-500 font-medium hover:underline cursor-pointer"
              >
                Login here
              </button>
            </p>
          ) : (
            <p>
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => setState("register")}
                className="text-green-500 font-medium hover:underline cursor-pointer"
              >
                Sign up
              </button>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          {state === "register" ? (
            <>
              <FaUser className="inline" />
              Create Account
            </>
          ) : (
            <>
              <FaLock className="inline" />
              Login
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default Login;
