import React, { useState } from "react";
import offer1 from "../assets/Offer1.png";
import offer2 from "../assets/Offer2.png";
import offer3 from "../assets/Offer3.png";

const OfferProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      image: offer1,
      name: "Lehenga",
      oldPrice: "₹5999",
      newPrice: "₹3499",
      description: "Stylish designer lehenga for weddings and parties.",
    },
    {
      id: 2,
      image: offer2,
      name: "Saree",
      oldPrice: "₹10900",
      newPrice: "₹7900",
      description: "Elegant silk saree with traditional patterns.",
    },
    {
      id: 3,
      image: offer3,
      name: "Shirt",
      oldPrice: "₹1900",
      newPrice: "₹1200",
      description: "Formal men's shirt made from premium cotton.",
    },
  ];

  const handleClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎁 Offer Products</h1>
      <p style={{ fontSize: "1.2rem", color: "#555" }}>
        These are all your discounted or best-seller items.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item)}
            style={{
              border: "2px solid black",
              padding: "20px",
              width: "200px",
              borderRadius: "10px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              transition: "transform 0.3s",
            }}
          >
            <div style={{ overflow: "hidden", borderRadius: "8px" }}>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  transition: "transform 0.4s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.1)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
            <h3 style={{ marginTop: "12px" }}>{item.name}</h3>
            <p>
              <del>{item.oldPrice}</del>{" "}
              <strong style={{ color: "#e91e63" }}>{item.newPrice}</strong>
            </p>
          </div>
        ))}
      </div>

      {/* Product Detail Section */}
      {selectedProduct && (
        <div
          style={{
            marginTop: "40px",
            padding: "30px",
            border: "2px solid #333",
            borderRadius: "10px",
            maxWidth: "500px",
            marginInline: "auto",
            backgroundColor: "#fefefe",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ marginBottom: "10px" }}>{selectedProduct.name}</h2>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            style={{ width: "100%", maxHeight: "300px", objectFit: "contain", marginBottom: "10px" }}
          />
          <p>{selectedProduct.description}</p>
          <p>
            <del>{selectedProduct.oldPrice}</del>{" "}
            <strong style={{ fontSize: "1.2rem", color: "green" }}>
              {selectedProduct.newPrice}
            </strong>
          </p>
          <button
            onClick={() => setSelectedProduct(null)}
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#333",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default OfferProducts;
