import { useEffect, useState } from "react";

function Staff() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [staff, setStaff] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    phone: "",
  });

  useEffect(() => {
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

  const filteredStaff = staff.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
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

  console.log("Submitting staff:", formData);

  try {
    const response = await fetch("http://localhost:5000/api/staff", {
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
      alert(data.message || "Failed to create staff");
      return;
    }

    setStaff((previousStaff) => [
      ...previousStaff,
      data.staff,
    ]);

    setFormData({
      name: "",
      role: "",
      phone: "",
    });

    setShowForm(false);

  } catch (error) {
    console.error("Error creating staff:", error);
    alert("Unable to connect to the backend");
  }
};

  const presentCount = staff.filter(
    (member) => member.status === "Present"
  ).length;

  const leaveCount = staff.filter(
    (member) => member.status === "On Leave"
  ).length;

  return (
    <main className="staff-page">

      <div className="page-header">
        <div>
          <h1>Staff</h1>
          <p>Manage your salon staff and their performance.</p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          + Add Staff
        </button>
      </div>

      <div className="staff-stats">

        <div className="staff-stat">
          <p>Total Staff</p>
          <h2>{staff.length}</h2>
        </div>

        <div className="staff-stat">
          <p>Present Today</p>
          <h2>{presentCount}</h2>
        </div>

        <div className="staff-stat">
          <p>On Leave</p>
          <h2>{leaveCount}</h2>
        </div>

        <div className="staff-stat">
          <p>Total Incentive</p>
          <h2>₹18,450</h2>
        </div>

      </div>

      <div className="staff-card">

        <div className="staff-toolbar">
          <h2>All Staff</h2>

          <input
            type="text"
            placeholder="Search staff..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="staff-table">

          <div className="staff-table-header">
            <span>Staff</span>
            <span>Role</span>
            <span>Phone</span>
            <span>Services</span>
            <span>Status</span>
          </div>

          {filteredStaff.map((member) => (
            <div className="staff-table-row" key={member.id}>

              <div className="staff-name">
                <div className="staff-avatar">
                  {member.name.charAt(0)}
                </div>

                <strong>{member.name}</strong>
              </div>

              <span>{member.role}</span>

              <span>{member.phone}</span>

              <span>{member.services}</span>

              <span
                className={`staff-status ${
                  member.status === "Present"
                    ? "present"
                    : "leave"
                }`}
              >
                {member.status}
              </span>

            </div>
          ))}

        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="staff-modal">

            <div className="modal-header">

              <div>
                <h2>Add Staff</h2>
                <p>Add a new member to your salon.</p>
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
                <label>Staff Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter staff name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Role</label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Role</option>
                  <option value="Senior Stylist">
                    Senior Stylist
                  </option>
                  <option value="Junior Stylist">
                    Junior Stylist
                  </option>
                  <option value="Hair Specialist">
                    Hair Specialist
                  </option>
                  <option value="Beautician">
                    Beautician
                  </option>
                </select>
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
                  Add Staff
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </main>
  );
}

export default Staff;