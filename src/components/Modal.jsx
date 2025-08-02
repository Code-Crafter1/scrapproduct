// // // // // src/components/Modal.jsx
// // // // import React from "react";
// // // // import "../styles/Modal.css";

// // // // const Modal = ({ image, onClose }) => {
// // // //   if (!image) return null;

// // // //   return (
// // // //     <div className="modal-overlay" onClick={onClose}>
// // // //       <div className="modal-content" onClick={(e) => e.stopPropagation()}>
// // // //         <img src={image} alt="Enlarged View" className="modal-img" />
// // // //         <button className="modal-close" onClick={onClose}>×</button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Modal;

// // // import React from "react";
// // // import "../styles/Modal.css";

// // // const Modal = ({ image, onClose }) => {
// // //   if (!image) return null;

// // //   return (
// // //     <div className="modal-overlay" onClick={onClose}>
// // //       <div className="modal-content" onClick={(e) => e.stopPropagation()}>
// // //         <img src={image} alt="Enlarged View" className="modal-img" />
// // //         <button className="modal-close" onClick={onClose}>×</button>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Modal;


// // // src/components/Modal.jsx
// // import React from 'react';
// // import '../styles/Modal.css';

// // const Modal = ({ image, onClose }) => {
// //   return (
// //     <div className="modal-overlay" onClick={onClose}>
// //       <div className="modal-content" onClick={(e) => e.stopPropagation()}>
// //         <img src={image} alt="Enlarged" />
// //         <button className="close-btn" onClick={onClose}>×</button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Modal;

// // src/components/Modal.jsx
// import React from 'react';
// import '../styles/Modal.css';

// const Modal = ({ image, onClose }) => {
//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//         <img src={image} alt="Enlarged" className="modal-image" />
//         <button className="close-btn" onClick={onClose}>×</button>
//       </div>
//     </div>
//   );
// };

// export default Modal;
// src/components/Modal.jsx
import React from "react";
import "../styles/Modal.css";

const Modal = ({ image, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={image} alt="Enlarged" className="modal-image" />
        <button className="modal-close" onClick={onClose}>×</button>
      </div>
    </div>
  );
};

export default Modal;
