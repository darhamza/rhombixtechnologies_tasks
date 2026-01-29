import { createContext, useState, useEffect } from "react";

export const FoodContext = createContext();

export const FoodProvider = ({ children }) => {
  // LocalStorage se initial foods load karo
  const [foods, setFoods] = useState(() => {
    const saved = localStorage.getItem("foods");
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Burger", category: "Fast Food", price: 350, image: "", rating: 4.5 },
      { id: 2, name: "Pizza", category: "Italian", price: 800, image: "", rating: 4.7 },
      { id: 3, name: "French Fries", category: "Snacks", price: 200, image: "", rating: 4.3 },
    ];
  });

  // LocalStorage update karo jab foods change ho
  useEffect(() => {
    localStorage.setItem("foods", JSON.stringify(foods));
  }, [foods]);

  const addFood = (food) => setFoods(prev => [...prev, { ...food, id: Date.now() }]);
  const deleteFood = (id) => setFoods(prev => prev.filter(f => f.id !== id));
  const updateFood = (updated) => setFoods(prev => prev.map(f => f.id === updated.id ? updated : f));

  return (
    <FoodContext.Provider value={{ foods, addFood, deleteFood, updateFood }}>
      {children}
    </FoodContext.Provider>
  );
};
