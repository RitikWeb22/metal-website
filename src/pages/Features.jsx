import React from "react";
import featureImg from "../assets/feature.png";
import Button from "../components/Button";
const features = [
  {
    title: "Artistic Freedom",
    desc: "Create visuals without boundaries. Break realism and explore unreal creativity.",
  },
  {
    title: "Emotion-First Design",
    desc: "Design experiences that connect emotionally, not just visually.",
  },
  {
    title: "High Performance",
    desc: "Optimized rendering and smooth interactions across all devices.",
  },
  {
    title: "Modern Design System",
    desc: "Consistency, scalability, and speed — without killing creativity.",
  },
  {
    title: "Responsive by Default",
    desc: "Perfect experience on desktop, tablet, and mobile screens.",
  },
  {
    title: "Creative Workflow",
    desc: "From idea to execution, everything flows naturally.",
  },
];

const Features = () => {
  return (
    <div className="bg-zinc-900 text-white min-h-screen max-w-max m-auto">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <h1 className="text-5xl md:text-6xl font-semibold mb-6">
          Crafted for creators who{" "}
          <span className="text-amber-400 font-cursive leading-20">
            think beyond reality
          </span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Powerful tools, immersive design, and artistic freedom — all built to
          help you create something unreal.
        </p>
      </section>

      {/* FEATURE GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-800/60 border border-white/10 rounded-2xl p-8 hover:border-r-amber-400 hover:scale-95 border-r-4 transition"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-6 pb-32 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-semibold mb-6 font-cursive text-amber-400">
            Design that feels alive
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            Motion, depth, and contrast come together to create immersive
            digital experiences. Every interaction feels intentional and
            expressive.
          </p>
          <p className="text-gray-400 leading-relaxed">
            This is not about following trends — it’s about setting them.
          </p>
        </div>

        <div className="h-[420px] rounded-3xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10">
          <img
            src={featureImg}
            alt=""
            className="w-full h-full object-contain drop-shadow-xl drop-shadow-amber-400/30"
          />
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-4xl font-semibold text-center mb-16">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {["Imagine", "Design", "Animate", "Launch"].map((step, index) => (
            <div
              key={index}
              className="bg-[#161616] border border-white/10 rounded-2xl p-6"
            >
              <span className="text-sm text-amber-400">Step {index + 1}</span>
              <h3 className="text-xl font-semibold mt-2 font-cursive">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-32 text-center">
        <h2 className="text-4xl font-semibold mb-6 font-roboto">
          Ready to create something unreal?
        </h2>
        <div className="flex justify-center gap-6">
          <Button
            title={"get started"}
            bgColor={"bg-white"}
            color={"text-black"}
          />
          <Button
            title={"view blogs"}
            bgColor={"bg-zinc-900"}
            color={"text-white"}
          />
        </div>
      </section>
    </div>
  );
};

export default Features;
