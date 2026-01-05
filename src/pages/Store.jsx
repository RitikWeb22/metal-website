import axios from "axios";
import React, { useEffect, useState } from "react";

const Store = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(
        "https://api.escuelajs.co/api/v1/categories/2/products?offset=0&limit=12"
      )
      .then((res) => {
        setProducts(res.data);
        console.log(res.data);

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-zinc-900 text-white min-h-screen max-w-max m-auto">
      {/* TOP */}
      <div className="h-[40vh] flex justify-end pb-4 items-center flex-col">
        <h1 className="text-5xl font-roboto">Our Store</h1>
        <p className="p-3 w-1/2 text-sm text-center text-gray-400 font-cursive">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores velit
          beatae dignissimos consequuntur omnis expedita hic.
        </p>
      </div>

      {/* BOTTOM */}
      <div className="px-10 pb-10">
        {loading ? (
          <p className="text-center text-gray-400">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-800/50 rounded-xl p-4 hover:scale-105 transition"
              >
                <img
                  src={item.images}
                  alt={item.title}
                  className="h-40 w-full object-cover  rounded-xl p-2"
                />
                <h2 className="mt-3 font-semibold text-sm line-clamp-2">
                  {item.title}
                </h2>
                <p className="text-green-400 mt-2 font-bold">₹ {item.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Store;
