import React from "react";
import { NavLink } from "react-router-dom";

const BlogCard = ({ article }) => {
  const { id, image, title, shortDesc, authorName, publishedDate } = article;

  return (
    <NavLink
      to={`/blog/${id}`}
      className="group bg-[#161616] rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 shrink-0 flex active:scale-95 "
    >
      {/* Image */}
      <div className="relative h-full overflow-hidden w-1/2">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-top from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 w-1/2 flex flex-col justify-between">
        <h3 className="text-xl font-semibold text-white leading-snug">
          {title}
        </h3>

        <p className="text-sm text-gray-400 line-clamp-3">{shortDesc}</p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
          <span>By {authorName}</span>
          <span>{publishedDate}</span>
        </div>
      </div>
    </NavLink>
  );
};

export default BlogCard;
