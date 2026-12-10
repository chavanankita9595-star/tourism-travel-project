import { Link } from "react-router-dom";

function DestinationCard({
  id,
  name,
  location,
  description,
  price,
  image,
  isFavorite,
  onToggleFavorite
}) {
  return (
    <div className="destination-card">

      <img src={image} alt={name} />

      <div className="card-content">

        <h2>{name}</h2>

        <p>📍 {location}</p>

        <p>{description}</p>

        <h3>₹{price}</h3>

        <button
          onClick={() => onToggleFavorite(id)}
          className="favorite-button"
        >
          {isFavorite ? "❤️ Remove Favorite" : "🤍 Add to Favorites"}
        </button>

        <Link
          to={`/destinations/${id}`}
          className="page-button"
        >
          Explore Now
        </Link>

      </div>
    </div>
  );
}

export default DestinationCard;