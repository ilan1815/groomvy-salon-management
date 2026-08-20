import { useEffect, useState } from "react";

function Inventory() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    stock: "",
    purchasePrice: "",
    sellingPrice: "",
  });

useEffect(() => {
  fetch("http://localhost:5000/api/inventory")
    .then((response) => response.json())
    .then((data) => {
      console.log("Inventory:", data);
      setProducts(data);
    })
    .catch((error) => {
      console.error("Error fetching inventory:", error);
    });
}, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const inStock = products.filter(
    (product) => product.stock > 5
  ).length;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  console.log("Submitting product:", formData);

  try {
    const response = await fetch(
      "http://localhost:5000/api/inventory",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          stock: Number(formData.stock),
          purchasePrice: Number(formData.purchasePrice),
          sellingPrice: Number(formData.sellingPrice),
        }),
      }
    );

    console.log("Response status:", response.status);

    const data = await response.json();

    console.log("Response data:", data);

    if (!response.ok) {
      alert(data.message || "Failed to create product");
      return;
    }

    setProducts((previousProducts) => [
      ...previousProducts,
      data.product,
    ]);

    setFormData({
      name: "",
      category: "",
      stock: "",
      purchasePrice: "",
      sellingPrice: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating product:", error);
    alert("Unable to connect to the backend");
  }
};

const getStockStatus = (stock) => {
  if (stock === 0) {
    return "Out of Stock";
  }

  if (stock <= 5) {
    return "Low Stock";
  }

  return "In Stock";
};

  return (
    <main className="inventory-page">

      <div className="page-header">
        <div>
          <h1>Inventory</h1>
          <p>Manage your salon products and stock.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + Add Product
        </button>
      </div>

      <div className="inventory-stats">

        <div className="inventory-stat">
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <div className="inventory-stat">
          <p>In Stock</p>
          <h2>{inStock}</h2>
        </div>

        <div className="inventory-stat">
          <p>Low Stock</p>
          <h2>{lowStock}</h2>
        </div>

        <div className="inventory-stat">
          <p>Out of Stock</p>
          <h2>{outOfStock}</h2>
        </div>

      </div>

      <div className="inventory-card">

        <div className="inventory-toolbar">

          <h2>Products</h2>

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <div className="inventory-table">

          <div className="inventory-table-header">
            <span>Product</span>
            <span>Category</span>
            <span>Stock</span>
            <span>Purchase Price</span>
            <span>Selling Price</span>
            <span>Status</span>
          </div>

          {filteredProducts.map((product) => {
            const status = getStockStatus(product.stock);

            return (
              <div
                className="inventory-table-row"
                key={product.id}
              >

                <div className="product-name">
                  <div className="product-icon">
                    📦
                  </div>

                  <strong>{product.name}</strong>
                </div>

                <span>{product.category}</span>

                <strong>{product.stock}</strong>

               <span>₹{product.purchase_price}</span>

              <span>₹{product.selling_price}</span>

                <span
                  className={`inventory-status ${
                    status === "In Stock"
                      ? "in-stock"
                      : status === "Low Stock"
                      ? "low-stock"
                      : "out-stock"
                  }`}
                >
                  {status}
                </span>

              </div>
            );
          })}

        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="inventory-modal">

            <div className="modal-header">

              <div>
                <h2>Add Product</h2>
                <p>Add a new product to your inventory.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">

                <label>Product Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Example: Shampoo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Category</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Category
                  </option>

                  <option value="Hair Care">
                    Hair Care
                  </option>

                  <option value="Hair Color">
                    Hair Color
                  </option>

                  <option value="Skin Care">
                    Skin Care
                  </option>

                  <option value="Grooming">
                    Grooming
                  </option>

                </select>

              </div>

              <div className="form-group">

                <label>Stock Quantity</label>

                <input
                  type="number"
                  name="stock"
                  min="0"
                  placeholder="10"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label>Purchase Price (₹)</label>

                  <input
                    type="number"
                    name="purchasePrice"
                    min="0"
                    placeholder="200"
                    value={formData.purchasePrice}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Selling Price (₹)</label>

                  <input
                    type="number"
                    name="sellingPrice"
                    min="0"
                    placeholder="300"
                    value={formData.sellingPrice}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="create-button"
                >
                  Add Product
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </main>
  );
}

export default Inventory;