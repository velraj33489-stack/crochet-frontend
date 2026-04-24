import React from "react";

const Welcome = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-pink-100 to-pink-300">

      <h1 className="text-5xl font-bold text-pink-800 mb-4">
        Crochet by Rasi 🧶
      </h1>

      <p className="text-lg text-gray-700 mb-3">
        Handmade with Love 💖
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg text-center mb-6">
        <p><strong>Name:</strong> Rasi</p>

        <p>
          <strong>Instagram:</strong>{" "}
          <a
            href="https://instagram.com/crochet_by_rasi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 underline"
          >
            @crochet_by_rasi
          </a>
        </p>

        <p><strong>Location:</strong> (optional)</p>
        <p><strong>Phone:</strong> (optional)</p>
      </div>

      <button
        onClick={() => window.location.href = "/home"}
        className="bg-pink-600 text-white px-6 py-3 rounded-xl text-lg hover:bg-pink-700 transition"
      >
        Enter Store
      </button>

    </div>
  );
};

export default Welcome;