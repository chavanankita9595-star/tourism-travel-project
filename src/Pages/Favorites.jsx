
import { useEffect, useState } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "../components/DestinationCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );
    setFavorites(savedFavorites);
  }, []);

  const favoriteDestinations = destinations.filter((destination) =>
    favorites.some((id) => String(id) === String(destination.id))
  );

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (favoriteId) => String(favoriteId) !== String(id)
    );

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="favorites-page">
      <h1>❤️ My Favorite Destinations</h1>

      {favoriteDestinations.length === 0 ? (
        <p>No Favorites Yet! Add your favorite destinations.</p>
      ) : (
        <div className="destination-list">
          {favoriteDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              {...destination}
              isFavorite={true}
              onToggleFavorite={removeFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
