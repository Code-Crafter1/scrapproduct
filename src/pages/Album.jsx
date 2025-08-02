// src/pages/Album.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/ProductCard.css";

const Album = () => {
  const navigate = useNavigate();
  const handleBack = () => navigate("/");

  const products = [
    { image: "/images/album1.jpg", name: "Travel Scrapbook", price: "₹599" },
    { image: "/images/album2.jpg", name: "Memory Album", price: "₹749" },
    { image: "/images/album3.jpg", name: "Custom Mini Book", price: "₹449" },
    { image: "/images/album1.jpg", name: "Vintage Album", price: "₹699" },
    // Add more as needed
  ];

  return (
    <div className="product-page">
      {/* Back Button */}
      <button className="back-button" onClick={handleBack}>
        ← Back to Home
      </button>

      {/* Product Cards Grid */}
      <div className="products-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            onBuy={() => alert(`Buying ${product.name}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Album;
