
import { Link } from "react-router-dom";

function DestinationCard(props) {
  return (
    <div className="destination-card">
      <img src={props.image} alt={props.name} />

      <div className="card-content">
        <h2>{props.name}</h2>
        <p>📍 {props.location}</p>
        <p>{props.description}</p>
        <h3>₹{props.price}</h3>

        <Link
          to={`/destinations/${props.id}`}
          className="page-button"
        >
          Explore Now
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;
