import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PostForm = () => {
  const [form, setForm] = useState({
    title: "",
    body: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        
        <h2 className="text-2xl font-bold text-gray-700 text-center mb-6">
          Create New Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title Input */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1 font-medium">Title</label>
            <input
              type="text"
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          {/* Body Input */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1 font-medium">Body</label>
            <textarea
              rows="4"
              className="border rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter body"
              value={form.body}
              onChange={(e) =>
                setForm({ ...form, body: e.target.value })
              }
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-4">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              ← Back
            </Link>

            <button
              type="submit"
              className="bg-blue-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PostForm;
