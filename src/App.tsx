import { useState } from "react";
import "./App.css";
import ProductImage from "./ProductImage.jsx";

import logo from "./assets/logo.svg";
import iconMenu from "./assets/icon-menu.svg";
import iconCart from "./assets/icon-cart.svg";
import avatar from "./assets/image-avatar.png";

function App() {
  const [productQuantity, setProductQuantity] = useState(0);

  const handleIncrement = () => {
    setProductQuantity((prevQuantity) => prevQuantity + 1);
  };

  const handleDecrement = () => {
    setProductQuantity((prevQuantity) => Math.max(0, prevQuantity - 1));
  };

  return (
    <>
      <header className="main-header">
        <div className="header-left">
          <button className="menu-button">
            <img src={iconMenu} alt="Menu" />
          </button>
          <img src={logo} alt="Sneakers Logo" className="logo" />
          <nav className="main-nav">
            <ul>
              <li>
                <a href="#">Collections</a>
              </li>
              <li>
                <a href="#">Men</a>
              </li>
              <li>
                <a href="#">Women</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="header-right">
          <button className="cart-button">
            <img src={iconCart} alt="Cart" />
          </button>
          <img src={avatar} alt="User Avatar" className="avatar" />
        </div>
      </header>

      <main className="main-container">
        <ProductImage />

        <div className="product-details-section">
          <p className="company-name">SNEAKER COMPANY</p>
          <h1 className="product-title">Fall Limited Edition Sneakers</h1>
          <p className="product-description">
            These low-profile sneakers are your perfect casual wear companion.
            Featuring a durable rubber outer sole, they'll withstand everything
            the weather can offer.
          </p>
          <div className="price-info">
            <span className="current-price">$125.00</span>
            <span className="discount">50%</span>
          </div>
          <p className="old-price">$250.00</p>

          <div className="add-to-cart-controls">
            <div className="quantity-controls">
              <button onClick={handleDecrement}>-</button>
              <span>{productQuantity}</span>
              <button onClick={handleIncrement}>+</button>
            </div>
            <button className="add-to-cart-button">
              <img
                src={iconCart}
                alt="Add to Cart"
                className="add-to-cart-icon"
              />
              Add to cart
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
