
import React from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import "./ProviderBookings.css";

function ProviderBookings() {
  return (
    <div className="provider-bookings-page">
      <header className="provider-bookings-header">
        <Link to="/provider-dashboard">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h2>CareNest</h2>
      </header>

      <main className="provider-bookings-content">
        <CalendarDays size={45} />
        <h1>Manage Bookings</h1>
        <p>View and manage bookings made by parents.</p>

        <div className="no-provider-bookings">
          <CalendarDays size={40} />
          <h3>No Bookings Yet</h3>
          <p>
            Parent bookings for your childcare centre
            will appear here.
          </p>
        </div>
      </main>
    </div>
  );
}

export default ProviderBookings;
