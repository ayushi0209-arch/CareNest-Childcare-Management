
import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Building2,
  MapPin,
  IndianRupee
} from "lucide-react";
import { Link } from "react-router-dom";
import "./MyCentres.css";

function MyCentres() {
  const [centres, setCentres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCentres = async () => {
      try {
        const token = localStorage.getItem("carenestToken");

        if (!token) {
          throw new Error("Please log in again.");
        }

        const response = await fetch(
          "http://https://carenest-backend-qpkh.onrender.com/api/centres/my",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch centres");
        }

        setCentres(data);

      } catch (error) {
        console.error("Fetch Centres Error:", error);
        alert(error.message || "Unable to load childcare centres.");
      } finally {
        setLoading(false);
      }
    };

    fetchCentres();
  }, []);

  return (
    <div className="my-centres-page">
      <header className="my-centres-header">
        <Link to="/provider-dashboard">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h2><Building2 /> CareNest</h2>
      </header>

      <main className="my-centres-content">
        <h1>My Childcare Centres</h1>
        <p>View the childcare centres you have added.</p>

        {loading ? (
          <p>Loading centres...</p>
        ) : centres.length === 0 ? (
          <div className="no-centres">
            <Building2 size={45} />
            <h3>No Centres Added Yet</h3>
            <p>Your added childcare centres will appear here.</p>
            <Link to="/add-centre">Add a Centre</Link>
          </div>
        ) : (
          <div className="centres-list">
            {centres.map((centre) => (
              <div className="centre-card" key={centre._id}>
                <h2>{centre.centreName}</h2>
                <p>
                  <MapPin size={16} /> {centre.location}, {centre.city}
                </p>
                <p>Age Group: {centre.ageGroup}</p>
                <p>
                  <IndianRupee size={16} /> {centre.fees} per hour
                </p>
                <p>{centre.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default MyCentres;
