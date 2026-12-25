
import React from "react";
import { User, Mail, Phone, ArrowLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import "./MyProfile.css";

function MyProfile() {
  const user = JSON.parse(localStorage.getItem("carenestUser")) || {};

  return (
    <div className="my-profile-page">
      <header className="profile-header">
        <Link to="/parent-dashboard" className="profile-back">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h2><Heart fill="currentColor" /> CareNest</h2>
      </header>

      <main className="profile-content">
        <h1>My Profile</h1>
        <p>View your registered account information.</p>

        <div className="profile-card">
          <div className="profile-avatar">
            <User size={45} />
          </div>

          <h2>{user.name || "Parent"}</h2>
          <span className="profile-role">{user.role || "Parent"}</span>

          <div className="profile-info">
            <div>
              <Mail />
              <span>{user.email || "Email not available"}</span>
            </div>

            <div>
              <Phone />
              <span>{user.phone || "Phone not available"}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyProfile;
