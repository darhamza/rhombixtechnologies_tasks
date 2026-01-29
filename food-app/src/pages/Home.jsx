import { useState, useContext, useEffect } from "react";
import { FoodContext } from "../context/FoodContext";
import FoodCard from "../components/FoodCard";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const { foods } = useContext(FoodContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [params] = useSearchParams();
  const urlCat = params.get("cat") || "All";

  useEffect(() => {
    setCategory(urlCat);
  }, [urlCat]);

  // Filter foods by search and category
  let filtered = foods.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    filtered = filtered.filter((item) => item.category === category);
  }

  const isFilteredView = category !== "All";

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-10">

      {/* HERO */}
      {!isFilteredView && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-10 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-center"
        >
          <div>
            <h1 className="text-4xl font-extrabold mb-3">
              Welcome to Mr Foodie
            </h1>
            <p className="text-white/90 max-w-md">
              Order fresh, tasty and hot meals delivered straight to your door.
            </p>
          </div>

          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="food"
            className="w-60 mt-6 md:mt-0 rounded-2xl shadow-lg"
          />
        </motion.div>
      )}

      {/* DEALS */}
      {!isFilteredView && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-4">Special Deals for You</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

            {/* Deal 1 */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-5 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold">Midnight Deal</h3>
              <p className="text-sm mt-2">Get 20% OFF on all orders after 12 AM</p>
              <span className="inline-block mt-3 bg-white text-red-600 px-3 py-1 rounded-full text-sm">
                Use: NIGHT20
              </span>
            </motion.div>

            {/* Deal 2 */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-5 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold">Buy 1 Get 1</h3>
              <p className="text-sm mt-2">Free burger on orders above Rs 999</p>
              <span className="inline-block mt-3 bg-white text-green-600 px-3 py-1 rounded-full text-sm">
                Use: BOGO
              </span>
            </motion.div>

            {/* Deal 3 */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-5 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold">Free Delivery</h3>
              <p className="text-sm mt-2">No delivery charges this weekend</p>
              <span className="inline-block mt-3 bg-white text-orange-600 px-3 py-1 rounded-full text-sm">
                Use: FREEDEL
              </span>
            </motion.div>

            {/* Deal 4 */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-5 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold">Weekend Special</h3>
              <p className="text-sm mt-2">Flat 15% OFF on Italian menu</p>
              <span className="inline-block mt-3 bg-white text-indigo-600 px-3 py-1 rounded-full text-sm">
                Use: ITALY15
              </span>
            </motion.div>

          </div>
        </motion.div>
      )}

      {/* SEARCH + FILTER */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-col sm:flex-row gap-4">
        <input
          className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Search your favorite food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Fast Food</option>
          <option>Italian</option>
          <option>Snacks</option>
        </select>
      </div>

      {/* MENU */}
      <div>
        <h2 className="text-3xl font-bold mb-6">
          {category === "All" ? "Full Menu" : `${category} Menu`}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <FoodCard key={item.id} food={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
