import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Not_Found from "./pages/Not_Found";
import { ToastContainer } from "react-toastify";
import Footer from "./components/Footer";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Login from "./components/Login";
import AllProducts from "./pages/AllProducts";
import ProductCategory from "./pages/ProductCategory";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Cart from "../src/pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/admin/SellerLogin";
import SellerLayout from "./pages/admin/SellerLayout";
import AddProduct from "./pages/admin/AddProduct";
import Orders from "./pages/admin/Orders";
import ProductList from "./pages/admin/ProductList";

function App() {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller } = useContext(AppContext);

  return (
    <>
      <div className="min-h-screen text-default text-green-700 bg-white">
        {isSellerPath ? null : <Navbar />}
        {showUserLogin ? <Login /> : null}
        <ToastContainer />

        <div
          className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
        >
          <Routes>
            {/* not found page */}
            <Route path="*" element={<Not_Found />} />
            {/* all routes */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/products/:category" element={<ProductCategory />} />
            <Route
              path="/products/:category/:id"
              element={<ProductDetails />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route
              path="/seller"
              element={isSeller ? <SellerLayout /> : <SellerLogin />}
            >
              <Route index element={isSeller ? <AddProduct /> : null} />
              <Route
                path="product-list"
                element={isSeller ? <ProductList /> : null}
              />
              <Route path="orders" element={isSeller ? <Orders /> : null} />
            </Route>
          </Routes>
        </div>
        {isSellerPath ? null : <Footer />}
      </div>
    </>
  );
}

export default App;
