// src/components/ProductCard.jsx
import React, { useState } from "react";
import "../styles/ProductCard.css";
import Modal from "./Modal"; // ensure this file exists

const ProductCard = ({ image, name, price, onBuy }) => {
  const [showModal, setShowModal] = useState(false);

  const handleImageClick = () => {
    setShowModal(true);
  };

  return (
    <>
      <div className="product-card">
        <img
          src={image}
          alt={name}
          className="product-image"
          onClick={handleImageClick}
        />
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price}</p>
        <button className="buy-button" onClick={onBuy}>
          Buy Now
        </button>
      </div>

      {showModal && (
        <Modal image={image} onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default ProductCard;
