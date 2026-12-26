
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Users, IndianRupee, Phone, Building2 } from "lucide-react";
import "./CentreDetails.css";

function CentreDetails() {
  const { id } = useParams();

  const [centre, setCentre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCentre = async () => {
      try {
        const response = await fetch("http://https://carenest-backend-qpkh.onrender.com/api/centres");

        if (!response.ok) {
          throw new Error("Unable to fetch centre details");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid centre data received");
        }

        const selectedCentre = data.find(
          (item) => item._id === id
        );

        if (!selectedCentre) {
          throw new Error("Childcare centre not found");
        }

        setCentre(selectedCentre);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCentre();
  }, [id]);

  if (loading) {
    return <div className="centre-message">Loading centre details...</div>;
  }

  if (error) {
    return (
      <div className="centre-message">
        <p>{error}</p>
        <Link to="/">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="centre-details-page">

      <Link to="/" className="centre-back-link">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <div className="centre-details-card">

        <div className="centre-details-banner">
          <span>🧸</span>
          <h1>{centre.centreName}</h1>
          <p>Welcome to CareNest Childcare</p>
        </div>

        <div className="centre-details-content">

          <h2>About This Centre</h2>
          <p>{centre.description}</p>

          <div className="centre-detail-item">
            <MapPin />
            <div>
              <strong>Location</strong>
              <p>{centre.location}, {centre.city}</p>
            </div>
          </div>

          <div className="centre-detail-item">
            <Users />
            <div>
              <strong>Age Group</strong>
              <p>{centre.ageGroup}</p>
            </div>
          </div>

          <div className="centre-detail-item">
            <IndianRupee />
            <div>
              <strong>Fees</strong>
              <p>₹{centre.fees} per hour</p>
            </div>
          </div>

          <div className="centre-detail-item">
            <Phone />
            <div>
              <strong>Contact Number</strong>
              <p>{centre.phone}</p>
            </div>
          </div>

          <div className="centre-detail-item">
            <Building2 />
            <div>
              <strong>Provider</strong>
              <p>{centre.provider?.name || "CareNest Provider"}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CentreDetails;
