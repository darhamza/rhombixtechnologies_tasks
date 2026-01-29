import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const goCategory = (cat) => {
    navigate(`/?cat=${cat}`);
    setOpen(false);
  };

  return (
    <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <h1 className="text-2xl font-extrabold">
        <Link to="/" className="hover:text-green-400">
          Mr Foodie 🍔
        </Link>
      </h1>

      <div className="flex items-center gap-8">
        {/* FOOD MENU */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="hover:text-green-400 font-medium"
          >
            Menu ▾
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-48 bg-white text-gray-800 rounded-xl shadow-xl z-50 overflow-hidden">
              <button
                onClick={() => goCategory("All")}
                className="block w-full text-left px-4 py-2 hover:bg-green-100"
              >
                🍽 All
              </button>
              <button
                onClick={() => goCategory("Fast Food")}
                className="block w-full text-left px-4 py-2 hover:bg-green-100"
              >
                🍔 Fast Food
              </button>
              <button
                onClick={() => goCategory("Italian")}
                className="block w-full text-left px-4 py-2 hover:bg-green-100"
              >
                🍕 Italian
              </button>
              <button
                onClick={() => goCategory("Snacks")}
                className="block w-full text-left px-4 py-2 hover:bg-green-100"
              >
                🍟 Snacks
              </button>
            </div>
          )}
        </div>

        <Link to="/cart" className="relative hover:text-green-400">
          🛒 Cart
          <span className="ml-2 bg-red-600 px-2 rounded-full">
            {cart.length}
          </span>
        </Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
            {user?.isAdmin && (
              <Link to="/admin" className="hover:text-green-400">
                🛠 Admin
              </Link>
            )}
          </>
        ) : (
          <>
            <span>{user.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
