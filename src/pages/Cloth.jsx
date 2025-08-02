// import ProductCard from "../components/ProductCard";

// const products = [
//   {
//     image: "/images/dress1.jpg",
//     name: "Cotton Kurti",
//     price: "₹899",
//   },
//   {
//     image: "/images/dress2.jpg",
//     name: "Printed Saree",
//     price: "₹1,499",
//   },
//   {
//     image: "/images/dress2.jpg",
//     name: "Printed Saree",
//     price: "₹1,499",
//   },
//   {
//     image: "/images/dress2.jpg",
//     name: "Printed Saree",
//     price: "₹1,499",
//   },
//   // Add more
// ];

// const Cloth = () => {
//   return (
//     <div className="products-grid">
//       {products.map((item, index) => (
//         <ProductCard
//           key={index}
//           image={item.image}
//           name={item.name}
//           price={item.price}
//           onBuy={() => alert(`Buying ${item.name}`)}
//         />
//       ))}
//     </div>
//   );
// };

// export default Cloth;

// src/pages/Cloth.jsx
import React from "react";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

const Cloth = () => {
  const navigate = useNavigate();
  const handleBack = () => navigate("/");

  const products = [
    { image: "/images/cloth1.jpg", name: "Stylish Kurti", price: "₹499" },
    { image: "/images/cloth2.jpg", name: "Trendy Saree", price: "₹899" },
        { image: "/images/cloth2.jpg", name: "Trendy Saree", price: "₹899" },
            { image: "/images/cloth2.jpg", name: "Trendy Saree", price: "₹899" },
                { image: "/images/cloth2.jpg", name: "Trendy Saree", price: "₹899" },
    // add more products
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

export default Cloth;
