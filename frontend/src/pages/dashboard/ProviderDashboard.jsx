import "./Dashboard.css";
import React from "react";
import {
  Heart,
  User,
  Bell,
  LogOut,
  Building2,
  CalendarDays,
  Users,
  IndianRupee,
  PlusCircle,
  ClipboardList
} from "lucide-react";

function ProviderDashboard() {
  const user = JSON.parse(localStorage.getItem("carenestUser")) || {
    name: "Provider"
  };

  const handleLogout = () => {
    localStorage.removeItem("carenestToken");
    localStorage.removeItem("carenestUser");
    window.location.href = "/login";
  };

  return (
    <div className="provider-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <Heart fill="currentColor" />
          <h2>CareNest</h2>
        </div>

        <div className="dashboard-profile">
          <Bell size={21} />
          <User size={22} />
          <span>{user.name}</span>
          <button onClick={handleLogout}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <main className="provider-content">
        <section className="provider-welcome">
          <div>
            <h1>Welcome, {user.name}! 🌸</h1>
            <p>Manage your childcare centre with CareNest.</p>
          </div>
          <Building2 size={55} />
        </section>

        <section className="provider-stats">
          <div className="provider-stat-card">
            <Users />
            <h3>Total Children</h3>
            <h2>0</h2>
          </div>

          <div className="provider-stat-card">
            <CalendarDays />
            <h3>Bookings</h3>
            <h2>0</h2>
          </div>

          <div className="provider-stat-card">
            <IndianRupee />
            <h3>Total Earnings</h3>
            <h2>₹0</h2>
          </div>
        </section>

        <section className="provider-management">
          <h2>Centre Management</h2>

          <div className="provider-actions">
            <button onClick={() => window.location.href = "/add-centre"}>
  <PlusCircle />
  Add Childcare Centre
</button>

           <button onClick={() => window.location.href = "/provider-bookings"}>
  <ClipboardList />
  Manage Bookings
</button>

            <button onClick={() => window.location.href = "/my-centres"}>
  <Building2 />
  My Centre Details
</button>
          </div>
        </section>

        <section className="provider-tip">
          <h3>💡 CareNest Tip</h3>
          <p>
            Keep your childcare centre information updated
            to help parents find the right care.
          </p>
        </section>
      </main>
    </div>
  );
}

export default ProviderDashboard;
