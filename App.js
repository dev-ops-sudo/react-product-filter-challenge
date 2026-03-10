import React, { useState } from 'react';

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
]; // [cite: 11]

const App = () => {
  // Controlled input states [cite: 62, 65]
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Logic to filter products dynamically [cite: 8, 63]
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase()); // Case-insensitive [cite: 25]
    
    const matchesCategory = 
      selectedCategory === "All" || product.category === selectedCategory; // [cite: 33]

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Product Search</h1>

      {/* Search Input [cite: 21] */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '10px', padding: '8px', width: '250px' }}
      />

      {/* Category Filter [cite: 30, 31] */}
      <div style={{ marginBottom: '20px' }}>
        {["All", "Electronics", "Clothing", "Home"].map(cat => (
          <button 
            key={cat} 
            onClick={() => setSelectedCategory(cat)}
            style={{ 
              marginRight: '5px', 
              padding: '5px 15px',
              backgroundColor: selectedCategory === cat ? '#007bff' : '#f0f0f0',
              color: selectedCategory === cat ? 'white' : 'black',
              border: '1px solid #ccc',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product List [cite: 12, 13] */}
      <div>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <strong>{product.name}</strong> - {product.category} - ₹{product.price} 
            </div> // [cite: 19]
          ))
        ) : (
          <p>No products found</p> // [cite: 59]
        )}
      </div>
    </div>
  );
};

export default App;