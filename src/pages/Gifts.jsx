import React from "react";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

const Gifts = () => {
  const navigate = useNavigate();
  const handleBack = () => navigate("/");

  const giftProducts = [
    {
      image: "/images/gift1.jpg",
      name: "Custom Scrapbook",
      price: "₹699",
    },
    {
      image: "/images/gift2.jpg",
      name: "Hamper Box",
      price: "₹1,299",
    },
    {
      image: "/images/gift3.jpg",
      name: "Mini Album",
      price: "₹899",
    },
    {
      image: "/images/gift4.jpg",
      name: "Customized Cushion",
      price: "₹499",
    },
    {
      image: "/images/gift5.jpg",
      name: "Handmade Greeting",
      price: "₹199",
    },
    // Add more gift items as needed
  ];

  return (
    <div className="product-page">
      <button className="back-button" onClick={handleBack}>
        ← Back to Home
      </button>

      <div className="products-grid">
        {giftProducts.map((product, index) => (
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

export default Gifts;
