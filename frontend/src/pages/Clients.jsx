import { useEffect, useState } from "react";

function Clients() {
  const [search, setSearch] = useState("");

  const [clients, setClients] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  useEffect(() => {
  fetch("http://localhost:5000/api/clients")
    .then((response) => response.json())
    .then((data) => {
      setClients(data);
    })
    .catch((error) => {
      console.error("Error fetching clients:", error);
    });
}, []);

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(search.toLowerCase())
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

  console.log("Submitting client:", formData);

  try {
    const response = await fetch("http://localhost:5000/api/clients", {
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
      alert(data.message || "Failed to create client");
      return;
    }

    setClients((previousClients) => [
      ...previousClients,
      data.client,
    ]);

    setFormData({
      name: "",
      phone: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating client:", error);
    alert("Unable to connect to the backend");
  }

};

  return (
    <main className="clients-page">

      <div className="page-header">
        <div>
          <h1>Clients</h1>
          <p>Manage your salon clients.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + Add Client
        </button>
      </div>

      <div className="client-stats">

        <div className="client-stat">
          <p>Total Clients</p>
          <h2>{clients.length}</h2>
        </div>

        <div className="client-stat">
          <p>New This Month</p>
          <h2>18</h2>
        </div>

        <div className="client-stat">
          <p>Returning Clients</p>
          <h2>142</h2>
        </div>

        <div className="client-stat">
          <p>Average Spending</p>
          <h2>₹2,850</h2>
        </div>

      </div>

      <div className="clients-card">

        <div className="clients-toolbar">
          <h2>All Clients</h2>

          <input
            type="text"
            placeholder="Search client..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="client-table">

          <div className="client-table-header">
            <span>Client</span>
            <span>Phone</span>
            <span>Visits</span>
            <span>Total Spent</span>
            <span>Last Visit</span>
          </div>

          {filteredClients.map((client) => (
            <div className="client-table-row" key={client.id}>

              <div className="client-name">
                <div className="client-avatar">
                  {client.name.charAt(0)}
                </div>

                <strong>{client.name}</strong>
              </div>

              <span>{client.phone}</span>

              <span>{client.visits}</span>

              <span>₹{client.spent}</span>

              <span>{client.lastVisit}</span>

            </div>
          ))}

        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="client-modal">

            <div className="modal-header">

              <div>
                <h2>Add Client</h2>
                <p>Add a new salon client.</p>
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

                <label>Client Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter client name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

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
                  Add Client
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </main>
  );
}

export default Clients;