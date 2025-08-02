// // src/components/Header.jsx
// import { Link, useNavigate } from "react-router-dom";
// import "../styles/Header.css";

// function Header({ isLoggedIn, setIsLoggedIn }) {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     navigate('/');
//   };

//   return (
//     <header className="header">
//       <div className="logo">Divya</div>
//       <nav>
//         <Link to="/">Home</Link>
//         <Link to="/upload">Upload Image</Link>
//         {isLoggedIn ? (
//           <button onClick={handleLogout}>Logout</button>
//         ) : (
//           <Link to="/auth">SignIn/SignUp</Link>
//         )}
//       </nav>
//     </header>
//   );
// }

// export default Header;

// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import "../styles/Header.css";

function Header({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">Divya</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/upload">Upload Image</Link>
        {isLoggedIn ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/auth">SignIn/SignUp</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
