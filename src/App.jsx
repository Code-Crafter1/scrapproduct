// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import Hero from './components/Hero';
// import Products from './components/Products';
// import About from './components/About';
// import UploadForm from './components/UploadForm';
// import Auth from './pages/Auth';

// function App() {
//   return (
//     <Router>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Hero />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/products" element={<Products />} />
//         <Route path="/upload" element={<UploadForm />} />
//         <Route path="/auth" element={<Auth />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";

// import ProductCard from "./components/ProductCard"; // Create this
import Products from "./components/Products"; // ✅ Make sure this is here
import UploadForm from "./components/UploadForm";
import Album from "./pages/Album";
import Auth from "./pages/Auth";
import Cloth from "./pages/Cloth";
import Gifts from "./pages/Gifts";
import Home from "./pages/Home";
// ✅ NEW import

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} /> {/* ✅ Update here */}
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/upload" element={<UploadForm />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/product/:name" element={<ProductCard />} /> */}
        <Route path="/cloth" element={<Cloth />} />
        <Route path="/gifts" element={<Gifts />} />
        <Route path="/album" element={<Album />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
