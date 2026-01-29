import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    getTotal
  } = useContext(CartContext);

  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 mb-3 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{item.name}</h2>
              <p>Rs {item.price}</p>
              <p>Qty: {item.qty}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => decreaseQty(item.id)}
                className="px-3 bg-gray-300"
              >
                −
              </button>

              <button
                onClick={() => increaseQty(item.id)}
                className="px-3 bg-gray-300"
              >
                +
              </button>

              <button
                onClick={() => removeItem(item.id)}
                className="px-3 bg-red-500 text-white"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <>
          <h2 className="text-xl font-bold mt-4">
            Total: Rs {getTotal()}
          </h2>

          <button
            onClick={() => navigate("/checkout")}
            className="mt-6 bg-green-600 text-white px-6 py-2 rounded"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
