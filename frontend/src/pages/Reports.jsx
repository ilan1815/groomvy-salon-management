import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

function Reports() {

const [sales, setSales] = useState([]);
const [appointments, setAppointments] = useState([]);
const [clients, setClients] = useState([]);
const [staff, setStaff] = useState([]);
const [services, setServices] = useState([]);
const [inventory, setInventory] = useState([]);
const [reportFilter, setReportFilter] = useState("This Week");

const getDateRange = () => {
  const today = new Date();
  const startDate = new Date();

    startDate.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);

  if (reportFilter === "This Week") {
    const day = today.getDay();
    const difference = day === 0 ? 6 : day - 1;
    startDate.setDate(today.getDate() - difference);
  }

  if (reportFilter === "This Month") {
    startDate.setDate(1);
  }

  if (reportFilter === "Last Month") {
    startDate.setMonth(today.getMonth() - 1);
    startDate.setDate(1);

    const endDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    );

    return { startDate, endDate };
  }

  if (reportFilter === "This Year") {
    startDate.setMonth(0);
    startDate.setDate(1);
  }

  return {
    startDate,
    endDate: today,
  };
};

const { startDate, endDate } = getDateRange();

const filteredSales = sales.filter((sale) => {
  if (!sale.date) return false;

  const saleDate = new Date(sale.date);

  return saleDate >= startDate && saleDate <= endDate;
});

const downloadExcelReport = () => {
  const reportData = filteredSales.map((sale) => ({
    "Invoice ID": `INV-${sale.id}`,
    Client: sale.client,
    Items: sale.items,
    Amount: Number(sale.amount),
    Payment: sale.payment,
    Status: sale.status,
    Date: sale.date
      ? new Date(sale.date).toLocaleDateString("en-IN")
      : "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(reportData);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Sales Report"
  );

  XLSX.writeFile(
    workbook,
    `Groomvy-${reportFilter.replaceAll(" ", "-")}-Report.xlsx`
  );
};

const filteredAppointments = appointments.filter((appointment) => {
  if (!appointment.date) return false;

  const appointmentDate = new Date(appointment.date);

  return appointmentDate >= startDate && appointmentDate <= endDate;
});

const filteredClients = clients.filter((client) => {
  if (!client.created_at) return false;

  const clientDate = new Date(client.created_at);

  return clientDate >= startDate && clientDate <= endDate;
});

useEffect(() => {
  fetch("http://localhost:5000/api/sales")
    .then((response) => response.json())
    .then((data) => {
      console.log("Reports Sales:", data);
      setSales(data);
    })
    .catch((error) => {
      console.error("Error fetching sales:", error);
    });

  fetch("http://localhost:5000/api/appointments")
    .then((response) => response.json())
    .then((data) => {
      console.log("Reports Appointments:", data);
      setAppointments(data);
    })
    .catch((error) => {
      console.error("Error fetching appointments:", error);
    });

  fetch("http://localhost:5000/api/clients")
    .then((response) => response.json())
    .then((data) => {
  console.log("Reports Clients:", data);
  console.log("First Client:", data[0]);
  setClients(data);
})
    .catch((error) => {
      console.error("Error fetching clients:", error);
    });

  fetch("http://localhost:5000/api/staff")
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log("Reports Staff:", data);
      setStaff(data);
    })
    .catch((error) => {
      console.error("Error fetching staff:", error);
    });

  fetch("http://localhost:5000/api/services")
    .then((response) => response.json())
    .then((data) => {
      console.log("Reports Services:", data);
      setServices(data);
    })
    .catch((error) => {
      console.error("Error fetching services:", error);
    });

  fetch("http://localhost:5000/api/inventory")
    .then((response) => response.json())
    .then((data) => {
      console.log("Reports Inventory:", data);
      setInventory(data);
    })
    .catch((error) => {
      console.error("Error fetching inventory:", error);
    });
}, []);

const totalRevenue = filteredSales.reduce(
  (total, sale) => total + Number(sale.amount),
  0
);

const totalSales = filteredSales.length;

const totalAppointments = filteredAppointments.length;

const totalClients = clients.length;

const newClients = filteredClients.length;

const totalStaff = staff.length;

const activeServices = services.length;

const inventoryProducts = inventory.length;

const averageSale =
  filteredSales.length > 0
    ? Math.round(totalRevenue / filteredSales.length)
    : 0;

const lowStockItems = inventory.filter(
  (product) => product.stock > 0 && product.stock <= 5
).length;

const salesData = filteredSales.reduce((result, sale) => {
  const date = new Date(sale.date);

  const day = date.toLocaleDateString("en-IN", {
    weekday: "short",
  });

  const existingDay = result.find(
    (item) => item.day === day
  );

  if (existingDay) {
    existingDay.amount += Number(sale.amount);
  } else {
    result.push({
      day,
      amount: Number(sale.amount),
    });
  }

  return result;
}, []);

  const topServices = Object.values(
  filteredAppointments.reduce((result, appointment) => {
    const serviceName = appointment.service;

    if (!serviceName) {
      return result;
    }

    if (!result[serviceName]) {
      result[serviceName] = {
        name: serviceName,
        count: 0,
      };
    }

    result[serviceName].count += 1;

    return result;
  }, {})
)
  .sort((a, b) => b.count - a.count)
  .slice(0, 4);

  const maxSale =
  salesData.length > 0
    ? Math.max(...salesData.map((item) => item.amount))
    : 0;

  const maxServiceCount =
  topServices.length > 0
    ? Math.max(...topServices.map((service) => service.count))
    : 0;

  return (
    <main className="reports-page">

      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Track your salon performance and business growth.</p>
        </div>

        <select
          className="report-filter"
         value={reportFilter}
         onChange={(event) => setReportFilter(event.target.value)}
         >
          <option>This Week</option>
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
         </select>
         <button
          className="download-report-button"
          onClick={downloadExcelReport}
          >
          ↓ Download Excel
         </button>
      </div>

      {/* KPI Cards */}

      <div className="report-stats">

        <div className="report-stat">
          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          <span className="positive">
            ↑ 12.5% from last week
          </span>
        </div>

        <div className="report-stat">
          <p>Total Sales</p>
          <h2>{totalSales}</h2>
          <span className="positive">
            ↑ 8.2% from last week
          </span>
        </div>

        <div className="report-stat">
          <p>Total Appointments</p>
          <h2>{totalAppointments}</h2>
          <span className="positive">
            ↑ 15.4% from last week
          </span>
        </div>

        <div className="report-stat">
          <p>New Clients</p>
          <h2>{newClients}</h2>
          <span className="positive">
            ↑ 10.8% from last week
          </span>
        </div>

      </div>

      {/* Sales Chart */}

      <div className="report-grid">

        <div className="report-card sales-chart-card">

          <div className="report-card-header">
            <div>
              <h2>Sales Overview</h2>
              <p>Revenue generated during the week.</p>
            </div>
          </div>

          <div className="sales-chart">

            {salesData.map((item) => {

              const height =
             maxSale > 0
             ? (item.amount / maxSale) * 100
              : 0;

              return (
                <div
                  className="chart-column"
                  key={item.day}
                >

                  <span className="chart-value">
                    ₹{item.amount}
                  </span>

                  <div className="chart-bar-container">

                    <div
                      className="chart-bar"
                      style={{
                        height: `${height}%`,
                      }}
                    ></div>

                  </div>

                  <span className="chart-label">
                    {item.day}
                  </span>

                </div>
              );
            })}

          </div>

        </div>

        {/* Top Services */}

        <div className="report-card">

          <div className="report-card-header">
            <div>
              <h2>Top Services</h2>
              <p>Most booked services.</p>
            </div>
          </div>

          <div className="top-services">

            {topServices.map((service, index) => (

              <div
                className="top-service"
                key={service.name}
              >

                <div className="service-rank">
                  {index + 1}
                </div>

                <div className="top-service-info">

                  <strong>{service.name}</strong>

                  <div className="service-progress">

                    <div
                    className="service-progress-fill"
                    style={{
                    width:
                    maxServiceCount > 0
                    ? `${(service.count / maxServiceCount) * 100}%`
                   : "0%",
                   }}
                   ></div>

                  </div>

                </div>

                <span>
                  {service.count}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Business Summary */}

      <div className="report-card summary-card">

        <div className="report-card-header">

          <div>
            <h2>Business Summary</h2>
            <p>Quick overview of your salon.</p>
          </div>

        </div>

        <div className="summary-grid">

          <div className="summary-item">
          <span>Total Clients</span>
          <strong>{totalClients}</strong>
          </div>

          <div className="summary-item">
          <span>Total Staff</span>
          <strong>{totalStaff}</strong>
          </div>

          <div className="summary-item">
          <span>Active Services</span>
          <strong>{activeServices}</strong>
          </div>

          <div className="summary-item">
          <span>Inventory Products</span>
          <strong>{inventoryProducts}</strong>
          </div>

          <div className="summary-item">
          <span>Average Sale</span>
          <strong>₹{averageSale.toLocaleString("en-IN")}</strong>
          </div>

          <div className="summary-item">
          <span>Low Stock Items</span>
          <strong>{lowStockItems}</strong>
          </div>

        </div>

      </div>

    </main>
  );
}

export default Reports;