import React from "react";

const PostCard = ({ post }) => {
  return (
    <article
      className="bg-white rounded-2xl shadow p-4  flex flex-col"
    >
      {/* Title */}
      <h3 className="font-semibold mb-2">
        {post.title}
      </h3>

      {/* Body */}
      <p className="text-sm text-gray-600 flex-1">
       {post.body}
      </p>

      {/* Actions */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">

          {/* Edit Button */}
          <button
            onClick={() => onEdit?.(postId)}
            className="text-sm px-2 py-1 rounded border border-gray-200 hover:bg-gray-50"
          >
            Edit
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete?.(postId)}
            className="text-sm px-2 py-1 rounded border border-red-100 text-red-700 hover:bg-red-50"
          >
            Delete
          </button>
        </div>

      </div>
    </article>
  );
};

export default PostCard;
