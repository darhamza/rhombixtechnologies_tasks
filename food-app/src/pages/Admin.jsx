import { useState, useContext } from "react";
import { FoodContext } from "../context/FoodContext";

const Admin = () => {
  const { foods, addFood, deleteFood, updateFood } = useContext(FoodContext);
  const [newFood, setNewFood] = useState({ name: "", category: "", price: "", image: "" });

  const handleAdd = () => {
    if (!newFood.name || !newFood.category || !newFood.price) return;
    addFood(newFood);
    setNewFood({ name: "", category: "", price: "", image: "" });
  };

  const handleEdit = (id, key, value) => {
    const updated = foods.find(f => f.id === id);
    if (updated) updateFood({ ...updated, [key]: value });
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Panel</h2>

      {/* Add Food Form */}
      <div className="mb-6 space-y-2">
        <input type="text" placeholder="Name" value={newFood.name} onChange={e => setNewFood({...newFood, name:e.target.value})} className="border p-2 rounded w-full"/>
        <input type="text" placeholder="Category" value={newFood.category} onChange={e => setNewFood({...newFood, category:e.target.value})} className="border p-2 rounded w-full"/>
        <input type="number" placeholder="Price" value={newFood.price} onChange={e => setNewFood({...newFood, price:e.target.value})} className="border p-2 rounded w-full"/>
        <input type="text" placeholder="Image URL" value={newFood.image} onChange={e => setNewFood({...newFood, image:e.target.value})} className="border p-2 rounded w-full"/>
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded mt-2">Add Food</button>
      </div>

      {/* Existing Foods */}
      <h3 className="text-2xl font-semibold mb-4">Existing Foods</h3>
      <div className="space-y-3">
        {foods.map(food => (
          <div key={food.id} className="flex flex-col md:flex-row md:items-center md:justify-between border p-2 rounded">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <input type="text" value={food.name} onChange={e => handleEdit(food.id,"name",e.target.value)} className="border p-1 rounded w-full md:w-40"/>
              <input type="text" value={food.category} onChange={e => handleEdit(food.id,"category",e.target.value)} className="border p-1 rounded w-full md:w-32"/>
              <input type="number" value={food.price} onChange={e => handleEdit(food.id,"price",e.target.value)} className="border p-1 rounded w-full md:w-20"/>
              <input type="text" value={food.image} onChange={e => handleEdit(food.id,"image",e.target.value)} className="border p-1 rounded w-full md:w-60"/>
            </div>
            <button onClick={()=>deleteFood(food.id)} className="bg-red-500 text-white px-3 py-1 rounded mt-2 md:mt-0">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
