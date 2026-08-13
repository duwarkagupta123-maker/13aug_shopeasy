import React from "react";
const ProductCard = ({ category, name, price }) => {
  const cardStyle = {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
    margin: "10px",
  };

  const categoryStyle = {
    fontSize: "14px",
    color: "#666",
    marginBottom: "8px"
  };

  const nameStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px"
  };

  const priceStyle = {
    fontSize: "16px",
    color: "#2a9d8f",
    marginBottom: "12px"
  };

  const buttonStyle = {
    display: "block",
    width: "100%",
    padding: "10px",
    background: "#264653",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "15px"
  };

  return (
    <div style={cardStyle}>
      <div style={categoryStyle}>{category}</div>
      <div style={nameStyle}>{name}</div>
      <div style={priceStyle}>${price}</div>
      <button className="buy-btn"style={buttonStyle}>Buy Now</button>
    </div>
  );
};

export default ProductCard;