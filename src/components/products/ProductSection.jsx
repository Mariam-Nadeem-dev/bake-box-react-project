import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";

function ProductSection() {
  return (
    <section className="product-section" id="shop">
      <h2>Fresh from the Oven</h2>

      <div className="products-row">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            name={product.name}
            price={product.price}
            image={product.image}
            inStock={product.inStock}
            left={product.left}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;