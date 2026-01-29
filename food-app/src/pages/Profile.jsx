import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return <p className="p-6">Not logged in</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Profile</h1>
      <p>Email: {user.email}</p>

      <button
        onClick={logout}
        className="mt-4 bg-red-600 text-white px-4 py-2"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
