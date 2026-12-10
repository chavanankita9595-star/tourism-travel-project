import { useState } from "react";
import packages from "../data/packages.json";

function PackageList() {
  const [priceFilter, setPriceFilter] = useState("All");
  const [durationFilter, setDurationFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filteredPackages = packages
    .filter((travelPackage) => {
      const matchesPrice =
        priceFilter === "All" ||
        (priceFilter === "Under5000" && travelPackage.price < 5000) ||
        (priceFilter === "5000-10000" &&
          travelPackage.price >= 5000 &&
          travelPackage.price <= 10000) ||
        (priceFilter === "Above10000" && travelPackage.price > 10000);

      const matchesDuration =
        durationFilter === "All" ||
        (durationFilter === "Short" && travelPackage.days <= 3) ||
        (durationFilter === "Medium" &&
          travelPackage.days >= 4 &&
          travelPackage.days <= 5) ||
        (durationFilter === "Long" && travelPackage.days > 5);

      return matchesPrice && matchesDuration;
    })
    .sort((a, b) => {
      if (sortOrder === "LowToHigh") {
        return a.price - b.price;
      }

      if (sortOrder === "HighToLow") {
        return b.price - a.price;
      }

      return 0;
    });

  function resetFilters() {
    setPriceFilter("All");
    setDurationFilter("All");
    setSortOrder("default");
    setSelectedPackage(null);
  }

  return (
    <section className="page">
      <h1>Our Tour Packages</h1>
      <p>Choose a package that suits your budget and travel plans.</p>

      {/* Filters and sorting */}
      <div className="package-filters">
        <label>
          Price:
          <select
            value={priceFilter}
            onChange={(event) => setPriceFilter(event.target.value)}
          >
            <option value="All">All Prices</option>
            <option value="Under5000">Under ₹5,000</option>
            <option value="5000-10000">₹5,000–₹10,000</option>
            <option value="Above10000">Above ₹10,000</option>
          </select>
        </label>

        <label>
          Duration:
          <select
            value={durationFilter}
            onChange={(event) => setDurationFilter(event.target.value)}
          >
            <option value="All">All Durations</option>
            <option value="Short">1–3 Days</option>
            <option value="Medium">4–5 Days</option>
            <option value="Long">More than 5 Days</option>
          </select>
        </label>

        <label>
          Sort by Price:
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="LowToHigh">Low to High</option>
            <option value="HighToLow">High to Low</option>
          </select>
        </label>

        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      {/* Package cards */}
      <div className="destination-container">
        {filteredPackages.length > 0 ? (
          filteredPackages.map((travelPackage) => (
            <div className="package-card" key={travelPackage.id}>
              <h2>{travelPackage.title}</h2>

              <p>📍 Destination: {travelPackage.destination}</p>
              <p>⏳ Duration: {travelPackage.duration}</p>
              <p>{travelPackage.description}</p>

              <h3>₹{travelPackage.price}</h3>

              <button
                className="page-button"
                onClick={() =>
                  setSelectedPackage(
                    selectedPackage?.id === travelPackage.id
                      ? null
                      : travelPackage
                  )
                }
              >
                {selectedPackage?.id === travelPackage.id
                  ? "Hide Details"
                  : "View Details"}
              </button>

              {/* Conditional details section */}
              {selectedPackage?.id === travelPackage.id && (
                <div className="package-details">
                  <h3>Package Highlights</h3>

                  <ul>
                    {travelPackage.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>

                  <p>
                    <strong>Destination:</strong>{" "}
                    {travelPackage.destination}
                  </p>

                  <p>
                    <strong>Duration:</strong> {travelPackage.duration}
                  </p>

                  <p>
                    <strong>Price:</strong> ₹{travelPackage.price}
                  </p>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="empty-message">
            No packages match your selected filters.
          </p>
        )}
      </div>
    </section>
  );
}

export default PackageList;