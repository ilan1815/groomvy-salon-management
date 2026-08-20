import { useEffect, useState } from "react";

function Services() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    duration: "",
    price: "",
  });

 useEffect(() => {
  fetch("http://localhost:5000/api/services")
    .then((response) => response.json())
    .then((data) => {
      setServices(data);
    })
    .catch((error) => {
      console.error("Error fetching services:", error);
    });
}, []);

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  const activeServices = services.filter(
    (service) => service.status === "Active"
  ).length;

  const categories = new Set(
    services.map((service) => service.category)
  ).size;

  const totalRevenue = services.reduce(
    (total, service) => total + Number(service.price),
    0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  console.log("Submitting service:", formData);

  try {
    const response = await fetch("http://localhost:5000/api/services", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    console.log("Response status:", response.status);

    const data = await response.json();

    console.log("Response data:", data);

    if (!response.ok) {
      alert(data.message || "Failed to create service");
      return;
    }

    setServices((previousServices) => [
      ...previousServices,
      data.service,
    ]);

    setFormData({
      name: "",
      category: "",
      duration: "",
      price: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating service:", error);
    alert("Unable to connect to the backend");
  }
};

  return (
    <main className="services-page">

      <div className="page-header">
        <div>
          <h1>Services</h1>
          <p>Manage the services offered by your salon.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + Add Service
        </button>
      </div>

      <div className="service-stats">

        <div className="service-stat">
          <p>Total Services</p>
          <h2>{services.length}</h2>
        </div>

        <div className="service-stat">
          <p>Active Services</p>
          <h2>{activeServices}</h2>
        </div>

        <div className="service-stat">
          <p>Categories</p>
          <h2>{categories}</h2>
        </div>

        <div className="service-stat">
          <p>Service Value</p>
          <h2>₹{totalRevenue}</h2>
        </div>

      </div>

      <div className="services-card">

        <div className="services-toolbar">

          <h2>All Services</h2>

          <input
            type="text"
            placeholder="Search service..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <div className="services-table">

          <div className="services-table-header">
            <span>Service</span>
            <span>Category</span>
            <span>Duration</span>
            <span>Price</span>
            <span>Status</span>
          </div>

          {filteredServices.map((service) => (
            <div
              className="services-table-row"
              key={service.id}
            >

              <div className="service-name">
                <div className="service-icon">
                  ✂
                </div>

                <strong>{service.name}</strong>
              </div>

              <span>{service.category}</span>

              <span>{service.duration} min</span>

              <strong>₹{service.price}</strong>

              <span
                className={`service-status ${
                  service.status === "Active"
                    ? "active"
                    : "inactive"
                }`}
              >
                {service.status}
              </span>

            </div>
          ))}

        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="service-modal">

            <div className="modal-header">

              <div>
                <h2>Add Service</h2>
                <p>Add a new service to your salon.</p>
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

                <label>Service Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Example: Haircut"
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

                  <option value="Hair">
                    Hair
                  </option>

                  <option value="Beauty">
                    Beauty
                  </option>

                  <option value="Grooming">
                    Grooming
                  </option>

                  <option value="Spa">
                    Spa
                  </option>
                </select>

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label>Duration (minutes)</label>

                  <input
                    type="number"
                    name="duration"
                    placeholder="30"
                    min="1"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Price (₹)</label>

                  <input
                    type="number"
                    name="price"
                    placeholder="300"
                    min="0"
                    value={formData.price}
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
                  Add Service
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </main>
  );
}

export default Services;