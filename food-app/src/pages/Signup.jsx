import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  // Email validation regex
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password validation: min 6 chars, at least 1 number and 1 letter
  const isValidPassword = (password) =>
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Empty fields check
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("All fields are required.");
      return;
    }

    // Email format check
    if (!isValidEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }

    // Password strength check
    if (!isValidPassword(password)) {
      setError(
        "Password must be at least 6 characters long and include letters and numbers."
      );
      return;
    }

    // Confirm password check
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Signup attempt
    const success = signup(email, password); // ye tumhara AuthContext function
    if (success) navigate("/"); // Signup ke baad home page
    else setError("Signup failed. Email may already exist.");
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-xl font-bold mb-4">Signup</h1>

      {/* Error message */}
      {error && <div className="text-red-600 mb-2">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className={`border p-2 w-full ${
            error && !email.trim() ? "border-red-600" : ""
          }`}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className={`border p-2 w-full ${
            error && !password.trim() ? "border-red-600" : ""
          }`}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          className={`border p-2 w-full ${
            error && !confirmPassword.trim() ? "border-red-600" : ""
          }`}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="bg-blue-600 text-white w-full py-2">
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;
