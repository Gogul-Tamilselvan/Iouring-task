import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const router =useNavigate();

  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    let temp = {};

    if (!form.username.trim()) {
      temp.username = "Username is required";
    }

    if (!form.password.trim()) {
      temp.password = "Password is required";
    }

    if (!form.confirmPassword.trim()) {
      temp.confirmPassword = "Confirm password is required";
    }

    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
      temp.confirmPassword = "Passwords do not match";
    }

    setErrors(temp);

    if (Object.keys(temp).length === 0) {
      toast .success("Signup successful! Please Login");
      router('/Login',{style:{padding:'20px'}})
    }
  };

  return (
    <div>
      <section className="container mx-auto px-4 min-h-screen flex items-center justify-center">
        <div className="flex flex-col gap-4 w-full max-w-sm p-6 rounded-xl shadow-2xl">
          <p className="text-2xl font-semibold text-center">Signup</p>

          {/* Username */}
          <input
            type="text"
            className="shadow-lg p-3 rounded"
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username}</p>
          )}

          {/* Password */}
          <input
            type="password"
            className="shadow-lg p-3 rounded"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          {/* Confirm Password */}
          <input
            type="password"
            className="shadow-lg p-3 rounded"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
          )}

          <button
            className="bg-black text-white p-3 hover:bg-stone-600"
            onClick={handleSubmit}
          >
            Signup
          </button>

          <Link className="text-center" to={"/Login"}>
            Already have an account?
          </Link>
        </div>
      </section>
    </div>
  );
};
