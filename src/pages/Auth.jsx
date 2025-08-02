import React, { useState } from 'react';
import '../styles/Auth.css';

function Auth() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="auth-container">
      <div className="form-box">
        {!isLogin ? (
          <div className="form">
            <h2>SIGN UP</h2>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button>SIGN UP</button>
            <div className="divider">OR</div>
            <div className="social-icons">
              <i className="fab fa-google"></i>
              <i className="fab fa-facebook"></i>
              <i className="fab fa-linkedin"></i>
            </div>
            <p>Already a user? <span onClick={() => setIsLogin(true)}>LOGIN</span></p>
          </div>
        ) : (
          <div className="form">
            <h2>LOGIN</h2>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me?</label>
            </div>
            <button>LOGIN</button>
            <p className="forgot">Forgot Password?</p>
            <div className="divider">OR</div>
            <div className="social-icons">
              <i className="fab fa-google"></i>
              <i className="fab fa-facebook"></i>
              <i className="fab fa-linkedin"></i>
            </div>
            <p>Need an account? <span onClick={() => setIsLogin(false)}>SIGN UP</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Auth;
