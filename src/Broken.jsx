import { products } from "./components/data/products.js";

const discount = 0;

function Broken() {
  return (
    <div className="broken-test">
      <h2>Menu</h2>

      {/* Show discount only when it is greater than zero */}
      {discount > 0 && (
        <p>Discount: {discount}%</p>
      )}

      <ul>
        {/* Display products using map */}
        {products.map((item) => (
          <li key={item.id}>
            {item.name}: Rs {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Broken;
