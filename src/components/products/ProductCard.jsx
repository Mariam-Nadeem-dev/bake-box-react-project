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
  const stockText =
    inStock && left > 0
      ? `${left} left in stock`
      : "Out of stock";

  return (
    <div className="product-card">
      <div className="image-container">
        <img
          src={image}
          alt={imageAlt || name}
          className="product-image"
        />

        {badgeText && <Badge text={badgeText} />}
      </div>

      <div className="product-content">
        {category && (
          <p className="product-category">{category}</p>
        )}

        <h3>{name}</h3>

        <p className="product-description">{description}</p>

        <p className="price">Rs {price}</p>

        <p className={inStock && left > 0 ? "in-stock" : "out-of-stock"}>
          {stockText}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;