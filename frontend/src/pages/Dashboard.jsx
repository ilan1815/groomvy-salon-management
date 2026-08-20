import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Dashboard() {

  const navigate = useNavigate();

const [sales, setSales] = useState([]);
const [appointments, setAppointments] = useState([]);
const [clients, setClients] = useState([]);
const [staff, setStaff] = useState([]);

const today = new Date().toLocaleDateString("en-CA");

useEffect(() => {
  fetch("http://localhost:5000/api/sales")
    .then((response) => response.json())
    .then((data) => {
      console.log("Dashboard Sales:", data);
      setSales(data);
    })
    .catch((error) => {
      console.error("Error fetching sales:", error);
    });

  fetch("http://localhost:5000/api/appointments")
  .then((response) => response.json())
  .then((data) => {
    console.log("Dashboard Appointments:", data);

    console.log("Today's date:", today);

   data.forEach((appointment) => {
  console.log(
    "Appointment:",
    appointment.client,
    "Date:",
    appointment.date,
    "Time:",
    appointment.time
  );
});

    setAppointments(data);
  })
  .catch((error) => {
    console.error("Error fetching appointments:", error);
  });

  fetch("http://localhost:5000/api/clients")
    .then((response) => response.json())
    .then((data) => {
      console.log("Dashboard Clients:", data);
      setClients(data);
    })
    .catch((error) => {
      console.error("Error fetching clients:", error);
    });

  fetch("http://localhost:5000/api/staff")
    .then((response) => response.json())
    .then((data) => {
      console.log("Dashboard Staff:", data);
      setStaff(data);
    })
    .catch((error) => {
      console.error("Error fetching staff:", error);
    });
}, []);

const totalSales = sales.reduce(
  (total, sale) => total + Number(sale.amount),
  0
);

const totalAppointments = appointments.length;

const totalClients = clients.length;

const activeStaff = staff.filter(
  (member) => member.status === "Active"
).length;

const formatAppointmentTime = (time) => {
  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};



const todaysAppointments = appointments
  .filter((appointment) => appointment.date === today)
  .slice(0, 4);


  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <button
            className="add-button"
            onClick={() => navigate("/appointments")}
            >
           + New Appointment
           </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Over All Sales</p>
            <h2>₹{totalSales.toLocaleString("en-IN")}</h2>
            <span>+12.5% from yesterday</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div>
            <p>Appointments</p>
            <h2>{totalAppointments}</h2>
            <span>8 remaining today</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Total Clients</p>
            <h2>{totalClients}</h2>
            <span>18 new this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div>
            <p>Active Staff</p>
            <h2>{activeStaff}</h2>
            <span>10 present today</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Today's Appointments</h2>
            <span
           onClick={() => navigate("/appointments")}
           style={{ cursor: "pointer" }}
            >
            View All
            </span>
          </div>

        {todaysAppointments.map((appointment) => (
              <div className="appointment-item" key={appointment.id}>
              <div>
              <strong>{appointment.client}</strong>
              <p>{appointment.service}</p>
             </div>

             <span>{formatAppointmentTime(appointment.time)}</span>
             </div>
             ))}
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h2>Recent Sales</h2>
            <span
           onClick={() => navigate("/sales")}
           style={{ cursor: "pointer" }}
           >
           View All
           </span>
          </div>

          {sales.slice(0, 4).map((sale) => (
             <div className="sale-item" key={sale.id}>
             <div>
             <strong>INV-{sale.id}</strong>
             <p>{sale.client}</p>
             </div>

             <strong>
          ₹{Number(sale.amount).toLocaleString("en-IN")}
              </strong>
              </div>
               ))}
        </div>
      </div>
    </main>
  );
}

export default Dashboard;