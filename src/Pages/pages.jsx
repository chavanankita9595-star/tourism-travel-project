import packages from "../data/packages.json";
import Favorites from "./Favorites.jsx";
import PackageList from "../components/PackageList.jsx";
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";

//HOME SECTION

export function Home() {
  return (
    <section className="home-page">

      {/* HERO SECTION */}
      <div className="hero-section">
        <h1>Explore The World 🌍</h1>
        <h2>Create Beautiful Memories!</h2>

        <p>
          Discover amazing destinations and enjoy
          unforgettable travel experiences.
        </p>

        <Link to="/destinations" className="page-button">
          Explore Destinations
        </Link>
      </div>

      {/* FEATURED DESTINATIONS */}
      <div className="featured-section">
        <h1>Popular Destinations 🌴</h1>

        <div className="featured-container">
          {destinations.slice(0, 3).map((place) => (
            <div className="featured-card" key={place.id}>
              <img src={place.image} alt={place.name} />

              <h2>{place.name}</h2>
              <p>{place.location}</p>
              <h3>₹{place.price}</h3>

              <Link
                to={`/destinations/${place.id}`}
                className="page-button"
              >
                Explore Now
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* POPULAR TRAVEL PACKAGES */}
      <div className="popular-packages">
        <h1>Popular Travel Packages ✈️</h1>

        <div className="package-container">
          {packages.slice(0, 3).map((item) => (
            <div className="home-package-card" key={item.id}>
              <h2>{item.title}</h2>

              <p>📍 {item.destination}</p>
              <p>🗓️ Duration: {item.duration}</p>

              <h3>₹{item.price}</h3>

              <Link to="/packages" className="page-button">
                View Package
              </Link>
            </div>
          ))}
        </div>
      </div>

{/* DASHBOARD SUMMARY */}
<div className="dashboard-summary">
  <h1>Our Travel Dashboard 📊</h1>

  <div className="summary-container">

    <div className="summary-card">
      <h2>🌍</h2>
      <h3>Total Destinations</h3>
      <h1>{destinations.length}</h1>
    </div>

    <div className="summary-card">
      <h2>✈️</h2>
      <h3>Available Packages</h3>
      <h1>{packages.length}</h1>
    </div>

  </div>
</div>


{/* CATEGORY CARDS */}
<div className="category-section">
  <h1>Explore By Category 🌍</h1>

  <div className="category-container">
    <div className="category-card">🏖️ Beach</div>
    <div className="category-card">⛰️ Mountain</div>
    <div className="category-card">🌿 Nature</div>
    <div className="category-card">🏰 Historical</div>
  </div>
</div>

{/* PROMOTIONAL SECTION */}
<div className="promotion-section">
  <h1>Ready for Your Next Adventure? ✈️</h1>

  <p>
    Discover amazing places and plan your dream holiday with us!
  </p>

  <Link to="/packages" className="page-button">
    Explore Travel Packages
  </Link>
</div>

    </section>
  );
}

// DESTINATION DETAILS PAGE
export function DestinationDetails() {

  // Get ID from URL
  const { id } = useParams();

  // Find destination using ID
  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid destination ID
  if (!destination) {
    return (
      <section className="page not-found">
        <h1>Destination Not Found! 😕</h1>

        <p>
          Sorry, the destination you are looking for does not exist.
        </p>

        <Link to="/destinations" className="page-button">
          Back to Destinations
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">

      <h1>{destination.name}</h1>

      <p className="details-location">
        📍 {destination.location}
      </p>

      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <div className="details-content">

        {/* Description */}
        <div className="details-box">
          <h2>About This Destination</h2>
          <p>{destination.description}</p>
        </div>

        {/* Tourist attractions */}
        {destination.attractions && (
          <div className="details-box">
            <h2>📍 Tourist Attractions</h2>

            <ul>
              {destination.attractions.map((place, index) => (
                <li key={index}>{place}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Best time */}
        {destination.bestTime && (
          <div className="details-box">
            <h2>🌤️ Best Time to Visit</h2>
            <p>{destination.bestTime}</p>
          </div>
        )}

        {/* Budget */}
        {destination.budget && (
          <div className="details-box">
            <h2>💰 Estimated Budget</h2>
            <p>{destination.budget}</p>
          </div>
        )}

        {/* Travel information */}
        {destination.travelInfo && (
          <div className="details-box">
            <h2>🚆 Travel Information</h2>
            <p>{destination.travelInfo}</p>
          </div>
        )}

        {/* Price */}
        <div className="details-box">
          <h2>Package Starting Price</h2>
          <h3>₹{destination.price}</h3>
        </div>

      </div>

      <Link to="/contact" className="page-button">
        Enquire Now
      </Link>

      <Link to="/destinations" className="page-button">
        Back to Destinations
      </Link>

    </section>
  );
}

// PACKAGES PAGE
export function Packages() {
  return  <PackageList />; (
    <section className="page">
      <h1>Our Travel Packages ✈️</h1>

      <div className="simple-card">
        <h2>Goa Package</h2>
        <p>Duration: 3 Days / 2 Nights</p>
        <h3>₹8,000</h3>
      </div>

      <div className="simple-card">
        <h2>Manali Package</h2>
        <p>Duration: 5 Days / 4 Nights</p>
        <h3>₹12,000</h3>
      </div>

      <div className="simple-card">
        <h2>Kerala Package</h2>
        <p>Duration: 4 Days / 3 Nights</p>
        <h3>₹10,000</h3>
      </div>
    </section>
  );
}

// FAVORITES PAGE


// ABOUT PAGE
export function About() {
  return (
    <section className="page">
      <h1>About Us</h1>

      <p>
        Tourism & Travel helps travelers discover beautiful
        destinations and plan memorable journeys.
      </p>
    </section>
  );
}

// CONTACT PAGE
export function Contact() {
  return (
    <section className="page">
      <h1>Contact Us 📞</h1>

      <p>
        Have questions about your trip?
        Contact us through our inquiry form.
      </p>
    </section>
  );
}

// 404 PAGE
export function NotFound() {
  return (
    <section className="page not-found">
      <h1>404 - Page Not Found</h1>

      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="page-button">
        Go to Home
      </Link>
    </section>
  );
}
export { Favorites };