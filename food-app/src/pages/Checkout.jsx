import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, getTotal, clearCart } = useContext(CartContext);
  const { placeOrder } = useContext(OrderContext);
  const navigate = useNavigate();

  const confirmOrder = () => {
    if (cart.length === 0) return;

    placeOrder({
      items: cart,
      total: getTotal(),
      date: new Date().toLocaleString(),
      status: "Pending",
    });

    clearCart();
    navigate("/success");
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <p>Total Items: {cart.length}</p>
      <p className="font-semibold mb-4">
        Total Amount: Rs {getTotal()}
      </p>

      <button
        onClick={confirmOrder}
        className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
      >
        Confirm Order
      </button>
    </div>
  );
};

export default Checkout;
