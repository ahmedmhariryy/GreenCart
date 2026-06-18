import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  // Initialize user and seller states from localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isSeller, setIsSeller] = useState(() => {
    return localStorage.getItem("isSeller") === "true";
  });

  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);

  // Initialize cartItems from localStorage
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("cartItems");
      return savedCart ? JSON.parse(savedCart) : {};
    }
    return {};
  });

  const [searchQuery, setSearchQuery] = useState("");

  // Persist states to localStorage when they change
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("isSeller", isSeller);
  }, [isSeller]);

  // fetch products from api
  const fetchProducts = async () => {
    setProducts(dummyProducts);
  };

  // Function to calculate total cart items count
  const getCartItemCount = () => {
    return Object.values(cartItems).reduce(
      (total, quantity) => total + quantity,
      0
    );
  };

  // Function to calculate total cart amount
  const getCartTotalAmount = () => {
    return Object.entries(cartItems).reduce((total, [itemId, quantity]) => {
      const product = products.find((p) => p.id === itemId || p._id === itemId);
      if (product) {
        return total + (product.offerPrice || product.price) * quantity;
      }
      return total;
    }, 0);
  };

  // add product to cart
  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Product added to cart");
  };

  // update cart item quantity
  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("Cart Updated");
  };

  // remove product from cart
  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    toast.success("Product Removed From Cart");
    setCartItems(cartData);
  };

  // logout function
  const logout = () => {
    setUser(null);
    setIsSeller(false);
    localStorage.removeItem("user");
    localStorage.removeItem("isSeller");
    navigate("/");
    toast.success("Logged out successfully");
  };

  // seller logout function
  const sellerLogout = () => {
    setIsSeller(false);
    localStorage.removeItem("isSeller");
    navigate("/seller");
    toast.success("Seller logged out successfully");
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    user,
    setUser,
    isSeller,
    setIsSeller,
    navigate,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    setCartItems,
    searchQuery,
    setSearchQuery,
    getCartItemCount,
    getCartTotalAmount,
    logout,
    sellerLogout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
