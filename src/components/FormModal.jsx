import React from "react";

const FormModal = ({ title, body, onTitleChange, onBodyChange, onSubmit, submitLabel = "Save" }) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Enter title..."
          className="w-full border rounded-md px-3 py-2 focus:ring-1 focus:ring-black focus:outline-none"
        />
      </div>

      {/* Body */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Body</label>
        <textarea
          value={body}
          onChange={(e) => onBodyChange(e.target.value)}
          placeholder="Enter description..."
          rows={4}
          className="w-full border rounded-md px-3 py-2 focus:ring-1 focus:ring-black focus:outline-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded-md hover:bg-stone-800 transition"
      >
        {submitLabel}
      </button>
    </form>
  );
};

export default FormModal;
