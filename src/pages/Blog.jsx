import React from "react";
import BlogCard from "../components/blogs/Card";

export const blogArticles = [
  {
    id: 1,
    image:
      "https://i.pinimg.com/736x/c5/f1/c8/c5f1c88a82c9495a00f652a1f1fdb33a.jpg",
    title: "When Art Becomes Unreal",
    shortDesc:
      "Art no longer mirrors reality — it reshapes emotion, imagination, and perception beyond physical limits.",
    detailContent:
      "In today’s digital-first world, art has moved beyond imitation. Unreal visuals, abstract forms, and impossible designs communicate emotion more deeply than realism ever could. Technology empowers creators to break natural laws and build experiences that feel alive, immersive, and expressive. Unreal art does not escape reality — it enhances it.",
    authorName: "Ritik",
    publishedDate: "Jan 02, 2026",
  },
  {
    id: 2,
    image:
      "https://i.pinimg.com/1200x/71/28/a5/7128a532f83131464b5f106319f7f872.jpg",
    title: "Designing With Emotion, Not Rules",
    shortDesc:
      "Rules guide design, but emotion is what truly connects users to an experience.",
    detailContent:
      "While grids, systems, and consistency matter, design becomes memorable only when emotion leads the process. Emotion-driven design builds trust, curiosity, and identity. When designers focus on how users feel rather than what looks correct, interfaces transform into meaningful digital experiences.",
    authorName: "Ritik",
    publishedDate: "Jan 05, 2026",
  },
  {
    id: 3,
    image:
      "https://i.pinimg.com/1200x/d3/88/c7/d388c7773b501d8be7f5b85e96a8cb42.jpg",
    title: "The Future of Digital Art Spaces",
    shortDesc:
      "Digital art spaces are evolving into immersive environments where users become part of the story.",
    detailContent:
      "The future of digital art lies in interaction and immersion. With motion, depth, and real-time experiences, art is no longer static. Users explore, react, and emotionally engage with digital environments, blurring the boundary between viewer and creator.",
    authorName: "Ritik",
    publishedDate: "Jan 08, 2026",
  },
  {
    id: 4,
    image:
      "https://i.pinimg.com/1200x/ac/25/67/ac2567121442e1fec055f9b1303acd93.jpg",
    title: "Why Minimalism Feels Powerful",
    shortDesc:
      "Minimalism is not about less content — it’s about stronger intention.",
    detailContent:
      "Minimalist design removes noise and amplifies meaning. By focusing on space, typography, and contrast, creators allow ideas to breathe. In a world overloaded with information, minimalism creates clarity, confidence, and emotional calm — making digital products feel premium and timeless.",
    authorName: "Ritik",
    publishedDate: "Jan 12, 2026",
  },
];

const Blog = () => {
  return (
    <div className=" bg-zinc-900 text-white py-10 max-w-max m-auto">
      <div className="top relative h-[50vh] -mt-10 bg-zinc-700 py-4 flex flex-col justify-center items-center gap-4">
        <h1 className="text-5xl font-roboto">Our Blogs</h1>
        <p className="text-sm font-roboto ">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero,
          earum!
        </p>
      </div>
      <div className="bottom blog-container bg-zinc-600 rounded-2xl w-[90%] h-screen -mt-10  m-auto relative z-10 overflow-auto grid grid-cols-2 gap-4 py-4 px-2">
        {blogArticles.map((article, index) => (
          <BlogCard key={index} article={article} />
        ))}
      </div>
    </div>
  );
};

export default Blog;
