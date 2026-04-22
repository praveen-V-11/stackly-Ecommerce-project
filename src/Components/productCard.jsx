import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card">
      <div className="card-img">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>

        <button className="add-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;