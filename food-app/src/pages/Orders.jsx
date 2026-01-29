import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

const Orders = () => {
  const { orders } = useContext(OrderContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📦 My Orders</h1>

      {orders.map((o) => (
        <div key={o.id} className="border p-4 mb-4 rounded">
          <p>Total: Rs {o.total}</p>
          <p>Items: {o.items.length}</p>
        </div>
      ))}
    </div>
  );
};

export default Orders;
