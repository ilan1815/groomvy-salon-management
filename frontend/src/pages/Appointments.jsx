import { useEffect, useState } from "react";

function Appointments() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [appointments, setAppointments] = useState([]);

  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);

  const [formData, setFormData] = useState({
    client: "",
    service: "",
    staff: "",
    date: "",
    time: "",
  });

  useEffect(() => {
  fetch("http://localhost:5000/api/appointments")
    .then((response) => response.json())
    .then((data) => {
      console.log("Appointments:", data);
      setAppointments(data);
    })
    .catch((error) => {
      console.error("Error fetching appointments:", error);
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

  fetch("http://localhost:5000/api/staff")
    .then((response) => response.json())
    .then((data) => {
      console.log("Staff:", data);
      setStaff(data);
    })
    .catch((error) => {
      console.error("Error fetching staff:", error);
    });
}, []);

  const filteredAppointments = appointments.filter((appointment) =>
    appointment.client.toLowerCase().includes(search.toLowerCase())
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

  console.log("Submitting appointment:", formData);

  try {
    const response = await fetch(
      "http://localhost:5000/api/appointments",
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
      alert(data.message || "Failed to create appointment");
      return;
    }

    setAppointments((previousAppointments) => [
  ...previousAppointments,
  data,
]);

    setFormData({
      client: "",
      service: "",
      staff: "",
      date: "",
      time: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating appointment:", error);
    alert("Unable to connect to the backend");
  }
};

  return (
    <main className="appointments-page">
      <div className="page-header">
        <div>
          <h1>Appointments</h1>
          <p>Manage your salon appointments.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + New Appointment
        </button>
      </div>

      <div className="appointment-stats">
        <div className="appointment-stat">
          <p>Total Appointments</p>
          <h2>{appointments.length}</h2>
        </div>

        <div className="appointment-stat">
          <p>Confirmed</p>
          <h2>
            {appointments.filter(
              (appointment) => appointment.status === "Confirmed"
            ).length}
          </h2>
        </div>

        <div className="appointment-stat">
          <p>Completed</p>
          <h2>
            {appointments.filter(
              (appointment) => appointment.status === "Completed"
            ).length}
          </h2>
        </div>

        <div className="appointment-stat">
          <p>Cancelled</p>
          <h2>
            {appointments.filter(
              (appointment) => appointment.status === "Cancelled"
            ).length}
          </h2>
        </div>
      </div>

      <div className="appointments-card">
        <div className="appointments-toolbar">
          <h2>Today's Appointments</h2>

          <input
            type="text"
            placeholder="Search client..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="appointment-table">
          <div className="table-header">
            <span>Client</span>
            <span>Service</span>
            <span>Staff</span>
            <span>Time</span>
            <span>Status</span>
          </div>

          {filteredAppointments.map((appointment) => (
            <div className="table-row" key={appointment.id}>
              <strong>{appointment.client}</strong>

              <span>{appointment.service}</span>

              <span>{appointment.staff}</span>

              <span>{appointment.time}</span>

              <span
                className={`status ${appointment.status.toLowerCase()}`}
              >
                {appointment.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="appointment-modal">
            <div className="modal-header">
              <div>
                <h2>New Appointment</h2>
                <p>Create a new salon appointment.</p>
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
                  <option value="">Select Client</option>

                       {clients.map((client) => (
                       <option key={client.id} value={client.name}>
                       {client.name}
                  </option>
                          ))}
                </select>
              </div>

              <div className="form-group">
                <label>Service</label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Service</option>

                     {services.map((service) => (
                     <option key={service.id} value={service.name}>
                     {service.name}
                     </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>Staff</label>

                <select
                  name="staff"
                  value={formData.staff}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Staff</option>

                        {staff.map((member) => (
                        <option key={member.id} value={member.name}>
                       {member.name}
                       </option>
                        ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>

                  <input
                    type="time"
                    name="time"
                    value={formData.time}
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

                <button type="submit" className="create-button">
                  Create Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Appointments;