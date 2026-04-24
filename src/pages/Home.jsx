import React, { useEffect, useState } from "react";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="bg-pink-600 text-white p-4 text-center text-xl font-bold">
        Crochet by Rasi 🧶
      </div>

      {/* Search */}
      <div className="p-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-2 rounded border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow hover:shadow-xl transition transform hover:scale-105 p-3"
          >
            <img
              src={`http://127.0.0.1:8000${item.image1}`}
              alt=""
              className="h-40 w-full object-cover rounded-md"
            />

            <h2 className="text-sm font-semibold mt-2">{item.name}</h2>

            <p className="text-xs text-gray-500">
              {item.description.slice(0, 40)}...
            </p>

            <p className="text-pink-600 font-bold mt-1">
              ₹{item.price}
            </p>

            <a
              href={`https://wa.me/8667058906?text=Hi, I want to buy ${item.name}`}
              target="_blank"
              className="block text-center bg-green-500 text-white text-sm mt-2 py-1 rounded"
            >
              Order Now
            </a>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Home;