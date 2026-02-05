import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard(props) {
  const [quantity, setQuantity] = useState(1);
  const [available, setAvailable] = useState(
  props.inStock ? props.available || 10 : 0
);

  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
  if (!props.inStock) return;
  if (available === 0) return;
  if (quantity > available) return;

  setMessage(`${quantity} x ${props.name} added to cart!`);
  setAvailable(prev => prev - quantity);
  setQuantity(1);

  setTimeout(() => setMessage(""), 3000);
};


  const handleViewDetails = () => {
    setMessage(`Viewing details for ${props.name}`);
    setTimeout(() => setMessage(""), 3000);
  };

  const increaseQuantity = () => {
    if (quantity < available) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="card">
      <img
        src={props.image}
        alt={props.name}
        className="product-img"
      />

      <h2>{props.name}</h2>
      <p className="price">₹{props.price}</p>

      <p className="available">Available: <span className="available-count">{available}</span></p>

      {props.inStock ? (
        <span className="stock in">In Stock</span>
      ) : (
        <span className="stock out">Out of Stock</span>
      )}

      <div className="quantity-section">
        <label>Quantity:</label>
        <div className="quantity-control">
          <button 
            className="qty-btn" 
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
          >
            −
          </button>
          <input 
            type="number" 
            value={quantity} 
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              if (val <= available && val >= 1) {
                setQuantity(val);
              }
            }}
            min="1"
            max={available}
            className="qty-input"
          />
          <button 
            className="qty-btn" 
            onClick={increaseQuantity}
            disabled={quantity >= available}
          >
            +
          </button>
        </div>
      </div>

      <div className="button-group">
        <button 
  className="btn btn-primary" 
  onClick={handleAddToCart}
  disabled={!props.inStock || available === 0}
>
  Add to Cart
</button>

        <button 
          className="btn btn-secondary" 
          onClick={handleViewDetails}
        >
          View Details
        </button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default ProductCard;