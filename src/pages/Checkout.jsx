import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const {
    cartItems,
    products,
    getCartTotalAmount,
    updateCartItem,
    removeFromCart,
    currency,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const handleCheckout = () => {
    alert("Order placed successfully!");
    navigate("/");
  };

  const cartList = Object.entries(cartItems).map(([itemId, quantity]) => {
    const product = products.find((p) => p.id === itemId || p._id === itemId);
    if (!product) return null;

    return (
      <div
        key={itemId}
        className="flex items-center justify-between p-4 border-b border-gray-200"
      >
        <div className="flex items-center gap-4">
          <img
            src={product.image[0]}
            alt={product.name}
            className="w-16 h-16 object-cover rounded-md"
          />
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-sm text-gray-600">
              Price: {currency}
              {product.offerPrice || product.price}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() =>
                  updateCartItem(itemId, Math.max(quantity - 1, 1))
                }
                className="px-2 py-1 bg-green-600 text-white rounded"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => updateCartItem(itemId, quantity + 1)}
                className="px-2 py-1 bg-green-600 text-white rounded"
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(itemId)}
                className="ml-4 text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
        <div className="text-right font-semibold text-green-700">
          {currency}
          {(product.offerPrice || product.price) * quantity}
        </div>
      </div>
    );
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-green-700">Checkout</h2>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {cartList.length > 0 ? (
          <>
            <div>{cartList}</div>

            <div className="p-4 border-t border-gray-200 flex justify-between items-center">
              <div className="text-xl font-bold text-green-700">
                Total: {currency}
                {getCartTotalAmount().toFixed(2)}
              </div>
              <button
                onClick={handleCheckout}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-all"
              >
                Place Order
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-10 text-gray-500 text-lg">
            Your cart is empty.
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
