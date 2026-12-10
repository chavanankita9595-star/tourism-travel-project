function PackageCard({ title, duration, price, description }) {
  return (
    <div className="package-card">
      <h2>{title}</h2>
      <p>⏳ Duration: {duration}</p>
      <p>{description}</p>
      <h3>₹{price}</h3>
      <button>Book Now</button>
    </div>
  );
}

export default PackageCard;