
import { useState, useEffect } from "react";
import DestinationCard from "./DestinationCard.jsx";
import destinations from "../data/destinations.json";

function DestinationList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("All");

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(id) {
    const updatedFavorites = favorites.some(
      (item) => String(item) === String(id)
    )
      ? favorites.filter((item) => String(item) !== String(id))
      : [...favorites, id];

    setFavorites(updatedFavorites);
  }

  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || destination.category === category;

    const price = Number(destination.price);

    const matchesBudget =
      budget === "All" ||
      (budget === "Under 5000" && price < 5000) ||
      (budget === "5000-10000" && price >= 5000 && price <= 10000) ||
      (budget === "Above 10000" && price > 10000);

    return matchesSearch && matchesCategory && matchesBudget;
  });

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setBudget("All");
  }

  return (
    <section className="destination-section">
      <h1>Explore Destinations 🌍</h1>

      <input
        type="text"
        placeholder="Search destination..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <h3>Choose Category</h3>
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Beach">Beach</option>
        <option value="Mountain">Mountain</option>
        <option value="Nature">Nature</option>
        <option value="Historical">Historical</option>
      </select>

      <h3>Choose Budget</h3>
      <select
        value={budget}
        onChange={(event) => setBudget(event.target.value)}
      >
        <option value="All">All Budgets</option>
        <option value="Under 5000">Under ₹5,000</option>
        <option value="5000-10000">₹5,000–₹10,000</option>
        <option value="Above 10000">Above ₹10,000</option>
      </select>

      <button onClick={resetFilters}>Reset Filters</button>

      <div className="destination-container">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              {...destination}
              isFavorite={favorites.some(
                (item) => String(item) === String(destination.id)
              )}
              onToggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <p>No destinations found.</p>
        )}
      </div>
    </section>
  );
}

export default DestinationList;
