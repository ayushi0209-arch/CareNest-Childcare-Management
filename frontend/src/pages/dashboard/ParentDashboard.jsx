import "./Dashboard.css"; 
import React from "react";
import {
  Heart,
  CalendarDays,
  MapPin,
  Clock,
  User,
  Search,
  Bell,
  LogOut
} from "lucide-react";
import { Link } from "react-router-dom";

function ParentDashboard() {
  const user = JSON.parse(localStorage.getItem("carenestUser")) || {
    name: "Parent"
  };

  return (
    <div className="parent-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <Heart fill="currentColor" />
          <h2>CareNest</h2>
        </div>

        <div className="dashboard-profile">
          <Bell size={21} />
          <User size={22} />
          <span>{user.name}</span>
          <button onClick={() => {
            localStorage.removeItem("carenestToken");
            localStorage.removeItem("carenestUser");
            window.location.href = "/login";
          }}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <main className="parent-content">
        <section className="parent-welcome">
          <div>
            <h1>Welcome back, {user.name}! 💗</h1>
            <p>Let's find the best care for your little one.</p>
          </div>
          <Heart size={55} />
        </section>

        <section className="parent-stats">
          <Link to="/" className="parent-stat-card">
  <Search />
  <h3>Find Childcare</h3>
  <p>Explore childcare centres near you.</p>
</Link>

          <Link to="/my-bookings" className="parent-stat-card">
  <CalendarDays />
  <h3>My Bookings</h3>
  <p>Manage your childcare bookings.</p>
</Link>

          <Link to="/my-profile" className="parent-stat-card">
  <User />
  <h3>My Profile</h3>
  <p>View and update your details.</p>
</Link>
        </section>

        <section className="parent-booking-section">
          <h2>Quick Actions</h2>

          <div className="parent-actions">
            <button onClick={() => window.location.href = "/"}>
  <MapPin /> Explore Childcare Centres
</button>

            <button onClick={() => window.location.href = "/my-bookings"}>
  <CalendarDays /> View My Bookings
</button>
          </div>
        </section>

        <section className="parent-tip">
          <h3>💡 CareNest Tip</h3>
          <p>
            Choose a childcare centre that matches your child's
            needs, location and daily routine.
          </p>
        </section>
      </main>
    </div>
  );
}

export default ParentDashboard;
