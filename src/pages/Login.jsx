import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();


  // If user was redirected to /login, this keeps the original location


  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Username is required";
    if (!form.password.trim() || form.password.length < 8)
      newErrors.password = "Password is required / 8 digits required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent full page reload
    if (!validate()) return;

    console.log("Attempt login:", form.username);
    login(form.username); // synchronous in your context
    console.log("After login, localStorage user:", localStorage.getItem("user"));

    // navigate to the original page (or "/") and replace history
    navigate('/', { replace: true });
  };

  return (
    <section className="container mx-auto px-4 min-h-screen flex items-center justify-center">
      <div className="flex flex-col gap-4 w-full max-w-sm p-6 rounded-xl shadow-2xl">
        <p className="text-2xl font-semibold text-center">Please Login</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            className="shadow-lg p-3 rounded"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}

          <input
            type="password"
            className="shadow-lg p-3 rounded"
            placeholder="Password"
            value={form.password}
            minLength={8}
            maxLength={12}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

          <button
            type="submit"
            className="bg-black text-white p-3 rounded hover:bg-stone-600"
          >
            Login
          </button>
        </form>

        <Link className="text-center" to="/signup">
          Don't have an account?
        </Link>
      </div>
    </section>
  );
};
