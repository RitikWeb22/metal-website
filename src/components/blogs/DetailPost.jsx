import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { blogArticles } from "../../pages/Blog";

const DetailPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = blogArticles.find((article) => article.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h2 className="text-2xl mb-4">Post not found</h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-10 text-white">
      {/* Top Navigation */}
      <div className="max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
        >
          ← Back
        </button>

        <button
          onClick={() => navigate("/")}
          className="text-sm text-gray-400 hover:text-white transition"
        >
          Home
        </button>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mt-10">
        <div className="rounded-3xl overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-100 object-cover "
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-semibold leading-tight mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-gray-400 mb-10">
          <span>By {post.authorName}</span>
          <span>•</span>
          <span>{post.publishedDate}</span>
        </div>

        <p className="text-lg text-gray-300 leading-relaxed">
          {post.detailContent}
        </p>
      </div>
    </div>
  );
};

export default DetailPost;
