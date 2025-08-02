// // // // import React from 'react';
// // // // import '../styles/Products.css';

// // // // const products = [
// // // //   { name: "Memory Cushion", desc: "Turn old clothes into cozy cushions" },
// // // //   { name: "Scrapbook", desc: "Preserve memories with style" },
// // // //   { name: "Mini Album", desc: "Pocket-sized memory holders" },
// // // //   { name: "Home Decor", desc: "Crafted from recycled items" },
// // // //   { name: "Hamper Box", desc: "Personalized gift boxes with love" }
// // // // ];

// // // // const Products = () => {
// // // //   return (
// // // //     <section className="products" id="products">
// // // //       <h2>Our Creative Products</h2>
// // // //       <div className="product-list">
// // // //         {products.map((item, index) => (
// // // //           <div className="product-card" key={index}>
// // // //             <h3>{item.name}</h3>
// // // //             <p>{item.desc}</p>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // };

// // // // export default Products;

// // // import React from 'react';
// // // import '../styles/Products.css';

// // // const products = [
// // //   { name: "Memory Cushion", desc: "Turn old clothes into cozy cushions" },
// // //   { name: "Scrapbook", desc: "Preserve memories with style" },
// // //   { name: "Mini Album", desc: "Pocket-sized memory holders" },
// // //   { name: "Home Decor", desc: "Crafted from recycled items" },
// // //   { name: "Hamper Box", desc: "Personalized gift boxes with love" }
// // // ];

// // // const Products = () => {
// // //   return (
// // //     <section className="products" id="products">
// // //       <h2>Our Creative Products</h2>
// // //       <div className="product-list">
// // //         {products.map((item, index) => (
// // //           <div className="product-card" key={index}>
// // //             <div className="product-content">
// // //               <h3>{item.name}</h3>
// // //               <p>{item.desc}</p>
// // //               <button className="explore-btn">Explore More</button>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Products;

// // import React from 'react';
// // import '../styles/Products.css';

// // const products = [
// //   {
// //     name: "Memory Cushion",
// //     desc: "Turn old clothes into cozy cushions",
// //     img: "https://i.pinimg.com/736x/65/d0/15/65d015e2cf681beff29dc2bfbf41076b.jpg"
// //   },
// //   {
// //     name: "Scrapbook",
// //     desc: "Preserve memories with style",
// //     img: "https://www.mymindfulmarket.com/media/catalog/product/cache/8/small_image/600x600/9df78eab33525d08d6e5fb8d27136e95/s/c/scrapbook_cover2.jpg"
// //   },
// //   {
// //     name: "Mini Album",
// //     desc: "Pocket-sized memory holders",
// //     img: "https://cdn.shopify.com/s/files/1/0274/9573/1636/products/mini-memory-book-album_1024x.jpg?v=1611994053"
// //   },
// //   {
// //     name: "Home Decor",
// //     desc: "Crafted from recycled items",
// //     img: "https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fill,w_730,h_547/k%2Farchive%2F9a42592d9c7b5d82e67a5ed565bfb443e44ceef8"
// //   },
// //   {
// //     name: "Hamper Box",
// //     desc: "Personalized gift boxes with love",
// //     img: "https://cdn.shopify.com/s/files/1/0273/6787/0275/products/giftbox-1.jpg?v=1649396539"
// //   }
// // ];

// // const Products = () => {
// //   return (
// //     <section className="products" id="products">
// //       <h2>Our Creative Products</h2>
// //       <div className="product-list">
// //         {products.map((item, index) => (
// //           <div className="product-card" key={index}>
// //             <img src={item.img} alt={item.name} className="product-img" />
// //             <div className="product-content">
// //               <h3>{item.name}</h3>
// //               <p>{item.desc}</p>
// //               <button className="explore-btn">Explore More</button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default Products;

// import React from 'react';
// import '../styles/Products.css';

// const products = [
//   {
//     name: "Memory Cushion",
//     desc: "Turn old clothes into cozy cushions",
//     img: "https://i.pinimg.com/736x/65/d0/15/65d015e2cf681beff29dc2bfbf41076b.jpg"
//   },
//   {
//     name: "Scrapbook",
//     desc: "Preserve memories with style",
//     img: "https://www.mymindfulmarket.com/media/catalog/product/cache/8/small_image/600x600/9df78eab33525d08d6e5fb8d27136e95/s/c/scrapbook_cover2.jpg"
//   },
//   {
//     name: "Mini Album",
//     desc: "Pocket-sized memory holders",
//     img: "https://cdn.shopify.com/s/files/1/0274/9573/1636/products/mini-memory-book-album_1024x.jpg?v=1611994053"
//   },
//   {
//     name: "Home Decor",
//     desc: "Crafted from recycled items",
//     img: "https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fill,w_730,h_547/k%2Farchive%2F9a42592d9c7b5d82e67a5ed565bfb443e44ceef8"
//   },
//   {
//     name: "Hamper Box",
//     desc: "Personalized gift boxes with love",
//     img: "https://cdn.shopify.com/s/files/1/0273/6787/0275/products/giftbox-1.jpg?v=1649396539"
//   }
// ];

// const Products = () => {
//   return (
//     <section className="products" id="products">
//       <h2>Our Creative Products</h2>
//       <div className="product-list">
//         {products.map((item, index) => (
//           <div className="product-card" key={index}>
//             <img src={item.img} alt={item.name} className="product-img" />
//             <div className="product-content">
//               <h3>{item.name}</h3>
//               <p>{item.desc}</p>
//               <button className="explore-btn">Explore More</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Products;

import { Link } from "react-router-dom";
import "../styles/Products.css";

const products = [
  {
    name: "Memory Cushion",
    desc: "Turn old clothes into cozy cushions",
    img: "/images/memory-cushion.jpg",
  },
  {
    name: "Scrapbook",
    desc: "Preserve memories with style",
    img: "/images/scrapbook1.jpeg",
  },
  {
    name: "Mini Album",
    desc: "Pocket-sized memory holders",
    img: "/images/mini-album.jpeg",
  },
  {
    name: "Home Decor",
    desc: "Crafted from recycled items",
    img: "/images/home-decor.jpg",
  },
  {
    name: "Hamper Box",
    desc: "Personalized gift boxes with love",
    img: "/images/hamper-box.jpg",
  },
  {
    name: "Mithila Art",
    desc: "Personalized Pintings  with love",
    img: "/images/hamper-box.jpg",
  },
];

const Products = () => {
  return (
    <section className="products" id="products">
      <h2>Our Creative Products</h2>
      <div className="product-list">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={item.name} className="product-img" />
            <div className="product-content">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              {/* <button className="explore-btn">Explore More</button> */}
              {/* <Link to={`/product/${item.name}`} state={{ product: item }}>
                <button className="explore-btn">Explore More</button>
              </Link> */}
              <Link
                to={
                  item.name === "Memory Cushion"
                    ? "/cloth"
                    : item.name === "Hamper Box"
                    ? "/gifts"
                    : item.name === "Mini Album"
                    ? "/album"
                    : `/product/${item.name}`
                }
                state={{ product: item }}
              >
                <button className="explore-btn">Explore More</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
