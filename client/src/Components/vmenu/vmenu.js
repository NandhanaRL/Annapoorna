import React, { useEffect, useState } from "react";
import axios from "axios";

export function Vmenu() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5140/viewmenu")
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => {
        console.error("Error fetching menu:", err);
      });
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Available Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px", justifyItems: "center", marginTop: "30px" }}>
        {products.map((product, index) => (
          <div key={index} style={{ width: "18rem", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", padding: "10px" }}>
            <img src={product.imageurl} alt={product.menuname} style={{ width: "100%", height: "200px", borderRadius: "8px", objectFit: "cover" }} />
            <h4 style={{ marginTop: "10px" }}>{product.menuname}</h4>
            <p style={{ color: "gray" }}>Rs. {product.price}</p>
            <p>{product.menudescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
