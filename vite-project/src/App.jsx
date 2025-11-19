import React, { useEffect, useState } from "react";
import axios from "axios";


export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
  axios.get("https://dummyjson.com/products")
    .then((res) => setProducts(res.data.products))
    .catch((err) => console.error(err));
}, []);

const handleViewDetails = (id) => {
  axios.get(`https://dummyjson.com/products/${id}`)
    .then((res) => {
      setSelectedProduct(res.data);
      setIsPopupOpen(true);
    })
    .catch((err) => console.error(err));
};

  return (
    <div style={{ padding: "30px" }}>
      <h1>Product List</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.brand}</td>
              <td>${p.price}</td>
              <td>
                <button onClick={() => handleViewDetails(p.id)}>
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isPopupOpen && selectedProduct && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#c9ebf8ff",
              padding: "20px",
              width: "400px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={selectedProduct.thumbnail}
              alt={selectedProduct.title}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            />

            <h2>{selectedProduct.title}</h2>
            <p><b>Brand:</b> {selectedProduct.brand}</p>
            <p><b>Price:</b> ${selectedProduct.price}</p>
            <p><b>Description:</b> {selectedProduct.description}</p>

            <button onClick={() => setIsPopupOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}