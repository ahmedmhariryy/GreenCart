import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { dummyAddress } from "../assets/assets";

const Cart = () => {
  const [showAddress, setShowAddress] = useState(false);
  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState(dummyAddress);
  const [selectedAddress, setSelectedAddress] = useState(dummyAddress[0]);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [shippingFee] = useState(0);
  const taxRate = 0.02; // 2% tax

  const {
    products,
    cartItems,
    currency,
    removeFromCart,
    getCartItemCount,
    updateCartItem,
    navigate,
    getCartTotalAmount,
  } = useContext(AppContext);

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find(
        (item) => item._id === key || item.id === key
      );
      if (product) {
        tempArray.push({
          ...product,
          quantity: cartItems[key],
        });
      }
    }
    setCartArray(tempArray);
  };

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  const handleQuantityChange = (productId, newQuantity) => {
    updateCartItem(productId, parseInt(newQuantity));
  };

  const calculateTax = () => {
    return getCartTotalAmount() * taxRate;
  };

  const calculateTotal = () => {
    return getCartTotalAmount() + calculateTax() + shippingFee;
  };

  return products.length > 0 && cartItems ? (
    <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-4 mx-auto gap-8">
      {/* Cart Items Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col mb-4 sm:mb-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 uppercase">
              All Products
            </h1>
            <div className="w-16 h-1 bg-green-600 rounded-full mt-2"></div>
          </div>
          <span className="text-green-600 font-medium">
            {getCartItemCount()} {getCartItemCount() === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* Desktop Table Headers */}
        <div className="hidden md:grid grid-cols-12 gap-4 text-gray-600 text-sm font-medium pb-4 border-b">
          <div className="col-span-6">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-2 text-center">Quantity</div>
          <div className="col-span-2 text-center">Total</div>
        </div>

        {/* Cart Items */}
        {cartArray.length > 0 ? (
          cartArray.map((product) => (
            <div
              key={product._id || product.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b items-center"
            >
              {/* Product Info */}
              <div className="col-span-6 flex items-center gap-4 cursor-pointer">
                <div
                  onClick={() => {
                    navigate(
                      `/products/${product.category.toLowerCase()}/${
                        product._id
                      }`
                    );
                    scrollTo(0, 0);
                  }}
                  className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100"
                >
                  <img
                    className="w-full h-full object-cover"
                    src={product.image[0] || product.image}
                    alt={product.name}
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{product.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {product.category}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="col-span-2 text-center">
                <p className="text-gray-700 font-medium">
                  {currency} {product.offerPrice || product.price}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="col-span-2 flex justify-center">
                <select
                  value={product.quantity}
                  onChange={(e) =>
                    handleQuantityChange(
                      product._id || product.id,
                      e.target.value
                    )
                  }
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {[...Array(10).keys()].map((num) => (
                    <option key={num + 1} value={num + 1}>
                      {num + 1}
                    </option>
                  ))}
                </select>
              </div>

              {/* Total */}
              <div className="col-span-2 flex items-center justify-center gap-4">
                <p className="text-gray-700 font-medium">
                  {currency} 
                  {(product.offerPrice || product.price) * product.quantity}
                </p>
                <button
                  onClick={() => removeFromCart(product._id || product.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 text-center">
            <p className="text-gray-500">Your cart is empty</p>
            <button
              onClick={() => navigate("/products")}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {cartArray.length > 0 && (
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => navigate("/products")}
              className="flex items-center gap-2 text-green-600 hover:text-green-800 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      {/* Order Summary */}
      {cartArray.length > 0 && (
        <div className="md:w-96 w-full bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Order Summary
          </h2>

          {/* Delivery Address */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                Delivery Address
              </h3>
              <button
                onClick={() => setShowAddress(!showAddress)}
                className="text-green-600 hover:text-green-800 text-sm"
              >
                {showAddress ? "Cancel" : "Change"}
              </button>
            </div>

            {showAddress ? (
              <div className="space-y-4">
                <select
                  value={selectedAddress.id}
                  onChange={(e) => {
                    const selected = addresses.find(
                      (a) => a.id === e.target.value
                    );
                    setSelectedAddress(
                      selected || {
                        id: "new",
                        name: "",
                        street: "",
                        city: "",
                        state: "",
                        country: "",
                        zip: "",
                      }
                    );
                  }}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="new">Add New Address</option>
                  {addresses.map((address) => (
                    <option key={address.id} value={address.id}>
                      {address.name}
                    </option>
                  ))}
                </select>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={selectedAddress.name}
                      onChange={(e) =>
                        setSelectedAddress({
                          ...selectedAddress,
                          name: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      placeholder="Full Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={selectedAddress.street}
                      onChange={(e) =>
                        setSelectedAddress({
                          ...selectedAddress,
                          street: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      placeholder="Street Address"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={selectedAddress.city}
                        onChange={(e) =>
                          setSelectedAddress({
                            ...selectedAddress,
                            city: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                        placeholder="City"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State/Province
                      </label>
                      <input
                        type="text"
                        value={selectedAddress.state}
                        onChange={(e) =>
                          setSelectedAddress({
                            ...selectedAddress,
                            state: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP/Postal Code
                      </label>
                      <input
                        type="text"
                        value={selectedAddress.zip}
                        onChange={(e) =>
                          setSelectedAddress({
                            ...selectedAddress,
                            zip: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                        placeholder="ZIP Code"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={selectedAddress.country}
                        onChange={(e) =>
                          setSelectedAddress({
                            ...selectedAddress,
                            country: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                        placeholder="Country"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      if (selectedAddress.id === "new") {
                        // Add new address
                        setAddresses([
                          ...addresses,
                          {
                            ...selectedAddress,
                            id: `addr-${Date.now()}`,
                          },
                        ]);
                      } else {
                        // Update existing address
                        setAddresses(
                          addresses.map((addr) =>
                            addr.id === selectedAddress.id
                              ? selectedAddress
                              : addr
                          )
                        );
                      }
                      setShowAddress(false);
                    }}
                    className="flex-1 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition text-sm"
                  >
                    Save Address
                  </button>

                  {selectedAddress.id !== "new" && (
                    <button
                      onClick={() => {
                        setAddresses(
                          addresses.filter(
                            (addr) => addr.id !== selectedAddress.id
                          )
                        );
                        setSelectedAddress(
                          addresses[0] || {
                            id: "new",
                            name: "",
                            street: "",
                            city: "",
                            state: "",
                            country: "",
                            zip: "",
                          }
                        );
                      }}
                      className="flex-1 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-sm"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-green-50 p-3 rounded-md">
                <p className="font-medium">{selectedAddress.name}</p>
                <p className="text-sm text-gray-600">
                  {selectedAddress.street}
                </p>
                <p className="text-sm text-gray-600">
                  {selectedAddress.city}, {selectedAddress.state}{" "}
                  {selectedAddress.zip}
                </p>
                <p className="text-sm text-gray-600">
                  {selectedAddress.country}
                </p>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">
              Payment Method
            </h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentOption === "COD"}
                  onChange={() => setPaymentOption("COD")}
                  className="text-green-600 focus:ring-green-500"
                />
                <span>Cash on Delivery</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="Online"
                  checked={paymentOption === "Online"}
                  onChange={() => setPaymentOption("Online")}
                  className="text-green-600 focus:ring-green-500"
                />
                <span>Online Payment</span>
              </label>
            </div>
          </div>

          {/* Order Total */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">
                {currency} {getCartTotalAmount().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600">
                {shippingFee === 0
                  ? "Free"
                  : `${currency}${shippingFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Tax ({taxRate * 100}%)</span>
              <span className="font-medium">
                {currency}
                {calculateTax().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between py-4 border-t border-gray-200 font-bold text-lg">
              <span>Total</span>
              <span className="text-green-600">
                {currency}
                {calculateTotal().toFixed(2)}
              </span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            onClick={() => navigate("/checkout")}
            className="w-full py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition flex items-center justify-center gap-2 mt-4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center py-32">
      <div className="text-center max-w-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 mx-auto text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mt-6">
          Your cart is empty
        </h2>
        <p className="text-gray-600 mt-2">
          Looks like you haven't added any items to your cart yet.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition font-medium"
        >
          Browse Products
        </button>
      </div>
    </div>
  );
};

export default Cart;
