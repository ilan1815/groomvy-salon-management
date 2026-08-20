import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside>
      <h2>GROOMVY</h2>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/appointments">Appointments</NavLink>
        <NavLink to="/sales">Sales</NavLink>
        <NavLink to="/clients">Clients</NavLink>
        <NavLink to="/staff">Staff</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/inventory">Inventory</NavLink>
        <NavLink to="/reports">Reports</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;