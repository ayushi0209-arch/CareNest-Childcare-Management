
import React, { useState } from "react";
import { ArrowLeft, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./AddCentre.css";

function AddCentre() {
  const [formData, setFormData] = useState({
    centreName: "",
    location: "",
    city: "",
    description: "",
    ageGroup: "",
    fees: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("carenestToken");

    if (!token) {
      alert("Please log in again.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://https://carenest-backend-qpkh.onrender.com/api/centres/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formData,
            fees: Number(formData.fees)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add centre");
      }

      alert("Childcare centre saved successfully!");

      setFormData({
        centreName: "",
        location: "",
        city: "",
        description: "",
        ageGroup: "",
        fees: "",
        phone: ""
      });

    } catch (error) {
      console.error("Add Centre Error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-centre-page">
      <header className="add-centre-header">
        <Link to="/provider-dashboard">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h2><Building2 /> CareNest</h2>
      </header>

      <main className="add-centre-content">
        <h1>Add Childcare Centre</h1>
        <p>Enter your childcare centre details below.</p>

        <form className="add-centre-form" onSubmit={handleSubmit}>
          <label>Centre Name</label>
          <input
            name="centreName"
            value={formData.centreName}
            onChange={handleChange}
            placeholder="Enter centre name"
            required
          />

          <label>Location / Address</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter full address"
            required
          />

          <label>City</label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your childcare centre"
            required
          />

          <label>Age Group</label>
          <input
            name="ageGroup"
            value={formData.ageGroup}
            onChange={handleChange}
            placeholder="Example: 1–5 years"
            required
          />

          <label>Fees Per Hour (₹)</label>
          <input
            type="number"
            name="fees"
            value={formData.fees}
            onChange={handleChange}
            placeholder="Enter hourly fees"
            min="0"
            required
          />

          <label>Contact Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter contact number"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Submit Centre Details"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddCentre;
