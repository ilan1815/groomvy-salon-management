import { useEffect, useState } from "react";

function Sales() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

 const [sales, setSales] = useState([]);
 const [clients, setClients] = useState([]);
 const [services, setServices] = useState([]);

  const [formData, setFormData] = useState({
    client: "",
    item: "",
    amount: "",
    payment: "",
  });

  useEffect(() => {
  fetch("http://localhost:5000/api/sales")
    .then((response) => response.json())
    .then((data) => {
      console.log("Sales:", data);
      setSales(data);
    })
    .catch((error) => {
      console.error("Error fetching sales:", error);
    });
}, []);

useEffect(() => {
  fetch("http://localhost:5000/api/clients")
    .then((response) => response.json())
    .then((data) => {
      console.log("Clients:", data);
      setClients(data);
    })
    .catch((error) => {
      console.error("Error fetching clients:", error);
    });

  fetch("http://localhost:5000/api/services")
    .then((response) => response.json())
    .then((data) => {
      console.log("Services:", data);
      setServices(data);
    })
    .catch((error) => {
      console.error("Error fetching services:", error);
    });
}, []);

  const filteredSales = sales.filter((sale) =>
    sale.client.toLowerCase().includes(search.toLowerCase())
  );

 const now = new Date();

const today =
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const todaysSales = sales.filter(
  (sale) => sale.date === today
);

console.log(
  "Sales with dates:",
  sales.map((sale) => ({
    id: sale.id,
    client: sale.client,
    amount: sale.amount,
    date: sale.date,
  }))
);

console.log("Today's date:", today);
console.log("Today's sales:", todaysSales);

const totalRevenue = todaysSales.reduce(
  (total, sale) => total + Number(sale.amount),
  0
);
  
const averageSale =
  todaysSales.length > 0
    ? Math.round(totalRevenue / todaysSales.length)
    : 0;

  const paidSales = sales.filter(
    (sale) => sale.status === "Paid"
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

  console.log("Submitting sale:", formData);

  try {
    const response = await fetch(
      "http://localhost:5000/api/sales",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    console.log("Response status:", response.status);

    const data = await response.json();

    console.log("Response data:", data);

    if (!response.ok) {
      alert(data.message || "Failed to create sale");
      return;
    }

    setSales((previousSales) => [
      ...previousSales,
      data.sale,
    ]);

    setFormData({
      client: "",
      item: "",
      amount: "",
      payment: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating sale:", error);
    alert("Unable to connect to the backend");
  }
};

  return (
    <main className="sales-page">

      <div className="page-header">
        <div>
          <h1>Sales</h1>
          <p>Track your salon sales and payments.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + New Sale
        </button>
      </div>

      <div className="sales-stats">

        <div className="sales-stat">
          <p>Today's Revenue</p>
          <h2>₹{totalRevenue}</h2>
        </div>

        <div className="sales-stat">
          <p>Total Sales</p>
          <h2>{sales.length}</h2>
        </div>

        <div className="sales-stat">
          <p>Average Sale</p>
          <h2>₹{averageSale}</h2>
        </div>

        <div className="sales-stat">
          <p>Paid Sales</p>
          <h2>{paidSales}</h2>
        </div>

      </div>

      <div className="sales-card">

        <div className="sales-toolbar">

          <h2>Sales History</h2>

          <input
            type="text"
            placeholder="Search client..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <div className="sales-table">

          <div className="sales-table-header">
            <span>Invoice</span>
            <span>Client</span>
            <span>Items</span>
            <span>Amount</span>
            <span>Payment</span>
            <span>Status</span>
          </div>

          {filteredSales.map((sale) => (
            <div
              className="sales-table-row"
              key={sale.id}
            >

              <strong>INV-{sale.id}</strong>

              <span>{sale.client}</span>

              <span>{sale.items}</span>

              <strong>₹{sale.amount}</strong>

              <span>{sale.payment}</span>

              <span className="sale-status paid">
                {sale.status}
              </span>

            </div>
          ))}

        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="sale-modal">

            <div className="modal-header">

              <div>
                <h2>New Sale</h2>
                <p>Create a new sales invoice.</p>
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

                <label>Client</label>

                <select
                      name="client"
                     value={formData.client}
                     onChange={handleChange}
                     required
>
                      <option value="">
                     Select Client
                     </option>

                     {clients.map((client) => (
                     <option key={client.id} value={client.name}>
                     {client.name}
                     </option>
                     ))}
                     </select>

              </div>

              <div className="form-group">

                 <label>Service / Product</label>

                 <select
                 name="item"
                 value={formData.item}
                 onChange={handleChange}
                 required
                 >
                 <option value="">
                  Select Service
                 </option>

                 {services.map((service) => (
                 <option key={service.id} value={service.name}>
                 {service.name}
                 </option>
                 ))}
                 </select>

                </div>

              <div className="form-group">

                <label>Amount (₹)</label>

                <input
                  type="number"
                  name="amount"
                  min="0"
                  placeholder="500"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Payment Method</label>

                <select
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Payment Method
                  </option>

                  <option value="Cash">
                    Cash
                  </option>

                  <option value="UPI">
                    UPI
                  </option>

                  <option value="Card">
                    Card
                  </option>

                </select>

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
                  Complete Sale
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </main>
  );
}

export default Sales;