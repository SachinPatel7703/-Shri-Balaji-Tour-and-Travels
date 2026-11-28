import { useState } from "react";
import "./App.css";

const tours = [
  { name: "Varanasi", location: "Uttar Pradesh", price: "₹4,999", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900", description: "Experience the spiritual beauty of the holy city." },

  { name: "Jaipur", location: "Rajasthan", price: "₹6,499", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900", description: "Explore royal palaces, forts and colourful markets." },

  { name: "Manali", location: "Himachal Pradesh", price: "₹8,999", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900", description: "Enjoy beautiful mountains and unforgettable adventures." },

  { name: "Goa", location: "Goa", price: "₹7,499", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900", description: "Relax on beautiful beaches and enjoy coastal life." },

  { name: "Agra", location: "Uttar Pradesh", price: "₹3,999", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900", description: "Discover the beauty of the world-famous Taj Mahal." },

  { name: "Udaipur", location: "Rajasthan", price: "₹6,999", image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900", description: "Experience beautiful lakes and royal architecture." },

  { name: "Kerala", location: "Kerala", price: "₹10,999", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900", description: "Explore peaceful backwaters and green landscapes." },

  { name: "Delhi", location: "Delhi", price: "₹4,499", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=900", description: "Explore historic monuments and India's capital." },

  { name: "Rishikesh", location: "Uttarakhand", price: "₹5,499", image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=900", description: "Enjoy river adventures, yoga and peaceful surroundings." },

  { name: "Darjeeling", location: "West Bengal", price: "₹9,499", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900", description: "Experience tea gardens and Himalayan views." },

  { name: "Amritsar", location: "Punjab", price: "₹5,499", image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?w=900", description: "Visit the Golden Temple and explore Punjabi culture." },

  { name: "Ooty", location: "Tamil Nadu", price: "₹8,499", image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900", description: "Enjoy beautiful gardens, hills and cool weather." },

  { name: "Andaman Islands", location: "Andaman and Nicobar Islands", price: "₹16,999", image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=900", description: "Explore crystal-clear waters and tropical beaches." },

  { name: "Shimla", location: "Himachal Pradesh", price: "₹7,999", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900", description: "Enjoy scenic hills and beautiful mountain views." },

  { name: "Leh Ladakh", location: "Ladakh", price: "₹14,999", image: "https://images.pexels.com/photos/13905847/pexels-photo-13905847.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Discover breathtaking mountains and adventurous roads." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    persons: "1",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Booking failed");
      }

      alert("Booking submitted successfully! We will contact you soon.");

      setForm({
        name: "",
        email: "",
        phone: "",
        destination: "",
        travelDate: "",
        persons: "1",
        message: ""
      });

    } catch (error) {
      alert("Booking could not be submitted. Please check whether the backend server is running.");
      console.error(error);
    }
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">

        <a href="#home" className="logo">
          <span className="logo-icon">✈</span>
          <span>
            Shri Balaji
            <small>TOUR & TRAVELS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#tours" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#booking" onClick={() => setMenuOpen(false)}>Booking</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <a href="#booking" className="nav-button">
          Book Your Trip
        </a>

      </header>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-tag">
            EXPLORE THE WORLD WITH US
          </span>

          <h1>
            Discover Your Next <span>Great Adventure</span>
          </h1>

          <p>
            Travel beyond boundaries and create unforgettable memories.
            Let Shri Balaji Tour & Travels make your journey special.
          </p>

          <div className="hero-buttons">
            <a href="#tours" className="primary-btn">
              Explore Tours →
            </a>

            <a href="#booking" className="secondary-btn">
              Start Your Journey
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>100+</strong>
              <small>Happy Travellers</small>
            </div>

            <div>
              <strong>15+</strong>
              <small>Destinations</small>
            </div>

            <div>
              <strong>24/7</strong>
              <small>Customer Support</small>
            </div>
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="intro section-padding">

        <span className="section-label">
          WELCOME TO SHRI BALAJI
        </span>

        <h2>Your Journey, Our Responsibility</h2>

        <p>
          We believe every journey should be comfortable, memorable and
          enjoyable. Choose your destination and let us help you plan
          your next adventure.
        </p>

      </section>

      {/* DESTINATIONS */}
      <section className="tours section-padding" id="tours">

        <div className="section-heading">

          <div>
            <span className="section-label">
              TRAVEL INSPIRATION
            </span>

            <h2>Popular Destinations</h2>

            <p>
              Explore our handpicked destinations across India.
            </p>
          </div>

          <a href="#booking" className="text-link">
            Plan Your Trip →
          </a>

        </div>

        <div className="tour-grid">

          {tours.map((tour) => (

            <article className="tour-card" key={tour.name}>

              <div className="tour-image">

                <img
                  src={tour.image}
                  alt={tour.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900";
                  }}
                />

                <span className="price-tag">
                  From {tour.price}
                </span>

              </div>

              <div className="tour-info">

                <span className="tour-location">
                  📍 {tour.location}
                </span>

                <h3>{tour.name}</h3>

                <p>{tour.description}</p>

                <a
                  href="#booking"
                  className="tour-link"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      destination: tour.name
                    }))
                  }
                >
                  Book This Tour →
                </a>

              </div>

            </article>

          ))}

        </div>
      </section>

      {/* EXPLORE */}
      <section className="explore">

        <div className="explore-image"></div>

        <div className="explore-content">

          <span className="section-label">
            EXPLORE WITH US
          </span>

          <h2>
            Make Every Journey an Experience to Remember
          </h2>

          <p>
            From peaceful destinations to exciting adventures, we help
            you discover new places with comfort and convenience.
          </p>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Comfortable Travel</h4>
              <p>Enjoy a smooth and convenient journey.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Affordable Packages</h4>
              <p>Travel experiences that fit your budget.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>
            <div>
              <h4>Dedicated Support</h4>
              <p>We are here to help throughout your trip.</p>
            </div>
          </div>

          <a href="#booking" className="primary-btn">
            Explore More →
          </a>

        </div>
      </section>

      {/* BOOKING */}
      <section
        className="booking-section section-padding"
        id="booking"
      >

        <div className="booking-heading">

          <span className="section-label">
            START YOUR JOURNEY
          </span>

          <h2>Plan Your Next Trip</h2>

          <p>
            Fill in your details and our team will contact you.
          </p>

        </div>

        <form className="booking-form" onSubmit={handleBooking}>

          <div className="form-grid">

            <div className="form-group">
              <label>Full Name *</label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label>Destination *</label>

              <select
                name="destination"
                value={form.destination}
                onChange={handleChange}
                required
              >
                <option value="">Select Destination</option>

                {tours.map((tour) => (
                  <option key={tour.name} value={tour.name}>
                    {tour.name}
                  </option>
                ))}

                <option value="Other">Other</option>

              </select>
            </div>

            <div className="form-group">
              <label>Travel Date *</label>

              <input
                type="date"
                name="travelDate"
                value={form.travelDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Travellers *</label>

              <select
                name="persons"
                value={form.persons}
                onChange={handleChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} Person{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label>Additional Message</label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your travel requirements..."
                rows="4"
              ></textarea>
            </div>

          </div>

          <button type="submit" className="submit-btn">
            Submit Booking Request →
          </button>

        </form>
      </section>

      {/* ABOUT */}
      <section className="about section-padding" id="about">

        <span className="section-label">
          ABOUT OUR COMPANY
        </span>

        <h2>
          Travel with Trust, Explore with Confidence
        </h2>

        <p>
          Shri Balaji Tour & Travels aims to make travel planning easy
          and enjoyable. We focus on customer satisfaction, comfortable
          journeys and memorable travel experiences.
        </p>

        <a href="#contact" className="primary-btn">
          Contact Our Team →
        </a>

      </section>

      {/* CONTACT */}
      <section className="contact section-padding" id="contact">

        <div className="contact-info">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>We Would Love to Hear From You</h2>

          <p>
            Have a question or planning a trip? Contact our team.
          </p>

        </div>

        <div className="contact-card">

          <div>
            <span>📞</span>
            <div>
              <h4>Phone</h4>
              <p>Contact us for booking enquiries</p>
            </div>
          </div>

          <div>
            <span>✉</span>
            <div>
              <h4>Email</h4>
              <p>Send us your travel enquiry</p>
            </div>
          </div>

          <div>
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>India</p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">

            <a href="#home" className="logo footer-logo">
              <span className="logo-icon">✈</span>
              <span>
                Shri Balaji
                <small>TOUR & TRAVELS</small>
              </span>
            </a>

            <p>
              Your journey begins with us. Travel more, explore more
              and create memories.
            </p>

          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#tours">Destinations</a>
            <a href="#about">About Us</a>
            <a href="#booking">Booking</a>
          </div>

          <div>
            <h4>Our Services</h4>
            <a href="#tours">Tour Packages</a>
            <a href="#booking">Travel Booking</a>
            <a href="#contact">Customer Support</a>
          </div>

          <div>
            <h4>Contact</h4>
            <p>India</p>
            <a href="#contact">Contact Our Team</a>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Shri Balaji Tour & Travels.
            All Rights Reserved.
          </p>

          <a href="#home">Back to Top ↑</a>

        </div>

      </footer>

    </div>
  );
}

export default App;