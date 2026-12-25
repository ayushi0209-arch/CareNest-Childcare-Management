
import React from "react";
import { CalendarDays, Clock, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import "./MyBookings.css";

function MyBookings() {
  return (
    <div className="my-bookings-page">
      <header className="bookings-header">
        <Link to="/parent-dashboard" className="back-link">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h2>CareNest 💗</h2>
      </header>

      <main className="bookings-content">
        <h1>My Bookings</h1>
        <p>View and manage your childcare bookings.</p>

        <div className="bookings-empty-card">
          <CalendarDays size={55} />
          <h2>No Bookings Yet</h2>
          <p>
            You haven't made any childcare bookings yet.
            Explore our childcare centres to get started!
          </p>

          <Link to="/" className="explore-bookings-btn">
            Explore Childcare Centres
          </Link>
        </div>
      </main>
    </div>
  );
}

export default MyBookings;
