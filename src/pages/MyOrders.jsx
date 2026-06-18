import { useContext, useEffect } from "react";
import { useState } from "react";
import { AppContext } from "../context/AppContext";
import { dummyOrders } from "../assets/assets";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { currency } = useContext(AppContext);
  const fetchMyOrders = async () => {
    setMyOrders(dummyOrders);
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);
  return (
    <div className="mt-16 pb-16">
      <div className="flex flex-col items-end w-max mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 uppercase mb-3">
          My orders
        </h1>
        <div className="w-20 h-1 bg-green-500 rounded-full"></div>
      </div>
      {myOrders.map((order, index) => (
        <div
          className="border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl"
          key={index}
        >
          <p className="flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col">
            <span className="">OrderId : {order._id}</span>
            <span className="">Payment : {order.paymentType}</span>
            <span className="">Total Amount : {currency} {order.amount}</span>
          </p>
          {order.items.map((item, index) => (
            <div
              className={`relative bg-white text-gray-500/70 ${
                order.items.length !== index + 1 && "border-b"
              } border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}
              key={index}
            >
              <div className="flex items-center mb-4 md:mb-0">
                <div className="bg-green-300 p-4 rounded-lg">
                  <img
                    src={item.product.image[0]}
                    className="w-16 h-16"
                    alt=""
                  />
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-medium text-gray-800">
                    {item.product.name}
                  </h2>
                  <p className="">{item.product.category}</p>
                </div>
              </div>
              <div className="flex flex-col justify-center md:ml-8 mb-4 md:mb-0">
                <p className="">Quantity: {item.quantity || "1"}</p>
                <p className="">Status: {order.status}</p>
                <p className="">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="text-green-600 font-medium text-lg">
                Amount: {currency} {item.product.offerPrice * item.quantity}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
