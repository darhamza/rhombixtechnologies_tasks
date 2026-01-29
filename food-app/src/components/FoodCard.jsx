import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";

const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
    >
      <img
        src={food.image}
        alt={food.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold">{food.name}</h2>
        <p className="text-sm text-gray-500">{food.category}</p>

        <div className="flex justify-between items-center mt-2">
          <span className="text-yellow-500">⭐ {food.rating}</span>
          <span className="font-semibold">Rs {food.price}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => addToCart(food)}
          className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FoodCard;
