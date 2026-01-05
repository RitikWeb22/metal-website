import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "remixicon/fonts/remixicon.css";
import Blog from "./pages/Blog";
import DetailPost from "./components/blogs/DetailPost";
import Features from "./pages/Features";
import Store from "./pages/Store";
import Register from "./pages/Register";
const App = () => {
  return (
    <div className="bg-zinc-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<DetailPost />} />
        <Route path="/feature" element={<Features />} />
        <Route path="/store" element={<Store />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
