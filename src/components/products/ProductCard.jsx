
import Badge from "./Badge";

function ProductCard({
  name,
  price,
  description,
  image,
  imageAlt,
  category,
  badgeText,
  inStock,
  left,
}) {
  // Check whether the product is actually available
  const available = inStock && left > 0;

  // Show stock information
  const stockText = available
    ? `${left} left in stock`
    : "Out of stock";

  return (
    <div className={`product-card ${available ? "available" : "sold-out"}`}>
      <div className="image-container">
        <img
          src={image}
          alt={imageAlt || name}
          className="product-image"
        />

        {/* Show only one badge */}
        {(badgeText || !available) && (
          <Badge text={!available ? "Sold out" : badgeText} />
        )}
      </div>

      <div className="product-content">
        {category && (
          <p className="product-category">{category}</p>
        )}

        <h3>{name}</h3>

        <p className="product-description">{description}</p>

        <p className="price">Rs {price}</p>

        {/* Show current stock information */}
        <p className={available ? "in-stock" : "out-of-stock"}>
          {stockText}
        </p>

        {/* Show button according to stock availability */}
        {available ? (
          <button className="add-to-box-btn">
            Add to box
          </button>
        ) : (
          <button className="unavailable-btn" disabled>
            Unavailable
          </button>
        )}

        {/* Show warning when fewer than 5 items are left */}
        {available && left < 5 && (
          <p className="low-stock">
            Only {left} left!
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
