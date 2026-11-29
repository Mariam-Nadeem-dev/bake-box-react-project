
function DrinkCard({
  name,
  price,
  size,
  available,
  popular,
  image,
}) {
  return (
    <div className={`drink-card ${available ? "available" : "sold-out"}`}>

      {/* Display drink image */}
      <div className="drink-image-container">
        <img
          src={image}
          alt={name}
          className="drink-image"
        />
      </div>

      {/* Show popular badge when drink is popular */}
      {popular && (
        <span className="popular-badge">Popular</span>
      )}

      <h3>{name}</h3>

      <p className="drink-size">Size: {size}</p>

      <p className="drink-price">Rs {price}</p>

      {/* Show availability status */}
      {available ? (
        <p className="drink-available">Available</p>
      ) : (
        <p className="drink-sold-out">Sold Out</p>
      )}

      {/* Show button according to availability */}
      {available ? (
        <button className="add-to-box-btn">
          Add to box
        </button>
      ) : (
        <button className="unavailable-btn" disabled>
          Unavailable
        </button>
      )}

    </div>
  );
}

export default DrinkCard;
