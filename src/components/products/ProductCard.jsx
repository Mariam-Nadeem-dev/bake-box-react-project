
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
  // Check product stock status
  const stockText =
    inStock && left > 0
      ? `${left} left in stock`
      : "Out of stock";

  return (
    <div className={`product-card ${inStock ? "available" : "sold-out"}`}>
      <div className="image-container">
        <img
          src={image}
          alt={imageAlt || name}
          className="product-image"
        />

        {/* Show only one badge */}
        {(badgeText || !inStock) && (
          <Badge text={!inStock ? "Sold out" : badgeText} />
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
        <p className={inStock && left > 0 ? "in-stock" : "out-of-stock"}>
          {stockText}
        </p>

        {/* Show button according to stock availability */}
        {inStock ? (
          <button className="add-to-box-btn">
            Add to box
          </button>
        ) : (
          <button className="unavailable-btn" disabled>
            Unavailable
          </button>
        )}

        {/* Show warning when fewer than 5 items are left */}
        {inStock && left > 0 && left < 5 && (
          <p className="low-stock">
            Only {left} left!
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
