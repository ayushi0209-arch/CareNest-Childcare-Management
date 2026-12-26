import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";
import ParentDashboard from "./pages/dashboard/ParentDashboard.jsx";
import ProviderDashboard from "./pages/dashboard/ProviderDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBookings from "./pages/MyBookings";
import MyProfile from "./pages/MyProfile";
import AddCentre from "./pages/AddCentre";
import MyCentres from "./pages/MyCentres";
import ProviderBookings from "./pages/ProviderBookings";
import CentreDetails from "./pages/CentreDetails";


const services = [
  { icon: "🌞", title: "Daycare", description: "Safe daily childcare for your little ones." },
  { icon: "🌙", title: "Night Care", description: "Reliable care for parents working night shifts." },
  { icon: "⏰", title: "Hourly Care", description: "Flexible childcare whenever you need it." },
  { icon: "📅", title: "Monthly Plans", description: "Affordable long-term childcare packages." },
];

function Home()  {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [age, setAge] = useState("");
  const [timing, setTiming] = useState("Any timing");
  const [centers, setCenters] = useState([]);
const [loadingCenters, setLoadingCenters] = useState(true);
const [centersError, setCentersError] = useState("");
useEffect(() => {
  const fetchCenters = async () => {
    try {
      const response = await fetch("http://https://carenest-backend-qpkh.onrender.com/api/centres");

      if (!response.ok) {
        throw new Error("Unable to fetch childcare centres");
      }

      const data = await response.json();

     if (Array.isArray(data)) {
  setCenters(data);
} else {
  console.error("Unexpected centres API response:", data);
  setCenters([]);
}
    } catch (error) {
      console.error("Fetch Centres Error:", error);
      setCentersError("Unable to load childcare centres. Please try again later.");
    } finally {
      setLoadingCenters(false);
    }
  };

  fetchCenters();
}, []);

  const searchCenters = () => {
    document.getElementById("centers")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">🧸</span>
          <span>Care<span className="brand-highlight">Nest</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#centers" onClick={() => setMenuOpen(false)}>Find Daycare</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <div className="nav-actions">
          <a href="/login" className="login-btn">Login</a>
          <a href="/register" className="register-btn">Get Started</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-label">💗 Care that feels like home</span>

          <h1>
            Your Child's Happiness,
            <span> Our Priority.</span>
          </h1>

          <p>
            Find trusted, verified and flexible childcare services
            for your little ones. Because every child deserves
            the best care, anytime and anywhere.
          </p>

          <div className="hero-buttons">
            <a href="#centers" className="primary-btn">
              Find Childcare →
            </a>
            <a href="#about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>24/7</strong>
              <span>Care availability</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Safety focused</span>
            </div>
            <div>
              <strong>Flexible</strong>
              <span>Care plans</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <div className="hero-illustration">👩‍👧</div>
            <span className="floating-heart">💗</span>
            <span className="floating-star">⭐</span>
            <div className="hero-note">
              <span>✓</span>
              Trusted childcare, all in one place!
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="search-section">
        <div className="search-heading">
          <h2>Find the Perfect Childcare</h2>
          <p>Search for trusted childcare centers near you.</p>
        </div>

        <div className="search-box">
          <div className="search-field">
            <label>📍 Location</label>
            <input
              type="text"
              placeholder="Enter city or area"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label>👶 Child's Age</label>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">Select age group</option>
              <option>Infant (0–1 year)</option>
              <option>Toddler (1–3 years)</option>
              <option>Preschool (3–6 years)</option>
            </select>
          </div>

          <div className="search-field">
            <label>🕒 Care Timing</label>
            <select value={timing} onChange={(e) => setTiming(e.target.value)}>
              <option>Any timing</option>
              <option>Day Care</option>
              <option>Night Care</option>
              <option>24×7 Care</option>
              <option>Emergency Care</option>
            </select>
          </div>

          <button className="search-btn" onClick={searchCenters}>
            Search Centers →
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Childcare That Fits Your Life</h2>
          <p>Flexible solutions designed around your family's needs.</p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#centers">Explore services →</a>
            </div>
          ))}
        </div>
      </section>

      
{/* FEATURED CENTERS */}
<section className="centers-section" id="centers">
  <div className="section-heading">
    <span>TRUSTED CHILDCARE</span>
    <h2>Explore Featured Daycare Centers</h2>
    <p>Discover caring environments for your little ones.</p>
  </div>

  <div className="center-grid">
    {loadingCenters ? (
      <p>Loading childcare centres...</p>
    ) : centersError ? (
      <p>{centersError}</p>
    ) : centers.length === 0 ? (
      <p>No childcare centres have been added yet.</p>
    ) : (
      centers
        .filter((center) =>
          !location ||
          `${center.location} ${center.city}`
            .toLowerCase()
            .includes(location.toLowerCase())
        )
        .map((center) => (
          <div className="center-card" key={center._id}>
            <div className="center-image pink">
              <span>🧸</span>
              <div className="center-rating">
                💗 CareNest
              </div>
            </div>

            <div className="center-info">
              <div className="center-tags">
                <span>Provider Listed</span>
              </div>

              <h3>{center.centreName}</h3>
              <p>📍 {center.location}, {center.city}</p>
              <p>👶 {center.ageGroup}</p>

              <div className="center-bottom">
                <strong>₹{center.fees}/hour</strong>
                <a href={`/centre/${center._id}`}>View Details →</a>
              </div>
            </div>
          </div>
        ))
    )}
  </div>

  <div className="center-footer">
    <p>Looking for more options?</p>
    <a href="/login" className="outline-btn">
      Explore All Centers →
    </a>
  </div>
</section>


      {/* WHY CHOOSE US */}
      <section className="about-section" id="about">
        <div className="about-visual">
          <div className="about-emoji">🏡</div>
          <div className="about-decoration">💛</div>
        </div>

        <div className="about-content">
          <span className="section-label">WHY CARENEST?</span>
          <h2>Peace of Mind for Parents. Loving Care for Children.</h2>
          <p>
            Finding the right childcare should never be stressful.
            CareNest brings parents and trusted childcare providers
            together through one convenient digital platform.
          </p>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Verified Caregivers</h4>
              <p>Provider verification and safety checks.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Flexible Availability</h4>
              <p>Day, night, hourly and 24×7 care options.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Transparent Pricing</h4>
              <p>Clear childcare plans and pricing details.</p>
            </div>
          </div>

          <a href="/register" className="primary-btn">Join CareNest →</a>
        </div>
      </section>

      {/* PROVIDER CTA */}
      <section className="provider-section">
        <div>
          <span>ARE YOU A CHILDCARE PROVIDER?</span>
          <h2>Grow Your Daycare Business With CareNest</h2>
          <p>Connect with more parents, manage bookings and grow your services.</p>
        </div>
        <a href="/register" className="provider-btn">Register Your Center →</a>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-icon">🧸</span>
              <span>Care<span className="brand-highlight">Nest</span></span>
            </a>
            <p>
              Making childcare simple, safe and accessible
              for every family.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#centers">Find Daycare</a>
          </div>

          <div>
            <h4>For Users</h4>
            <a href="/login">Parent Login</a>
            <a href="/register">Parent Registration</a>
            <a href="/register">Provider Registration</a>
          </div>

          <div>
            <h4>Contact</h4>
            <p>📍 India</p>
            <p>✉️ support@carenest.com</p>
            <p>☎️ Customer Support</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 CareNest. All rights reserved.</p>
          <p>Made with 💗 for little ones and their families.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/parent-dashboard"
        element={
          <ProtectedRoute allowedRole="Parent">
            <ParentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider-dashboard"
        element={
          <ProtectedRoute allowedRole="Provider">
            <ProviderDashboard />
          </ProtectedRoute>
        }
      /><Route
  path="/my-bookings"
  element={
    <ProtectedRoute allowedRole="Parent">
      <MyBookings />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-profile"
  element={
    <ProtectedRoute allowedRole="Parent">
      <MyProfile />
    </ProtectedRoute>
  }
/>
<Route
  path="/add-centre"
  element={
    <ProtectedRoute allowedRole="Provider">
      <AddCentre />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-centres"
  element={
    <ProtectedRoute allowedRole="Provider">
      <MyCentres />
    </ProtectedRoute>
  }
/>
<Route
  path="/provider-bookings"
  element={
    <ProtectedRoute allowedRole="Provider">
      <ProviderBookings />
    </ProtectedRoute>
  }
/>
<Route
  path="/centre/:id"
  element={<CentreDetails />}
/>
</Routes>


  );
}

export default App;
