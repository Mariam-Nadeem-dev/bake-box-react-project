
import { drinks } from "../data/cafeDrinks.js";
import DrinkCard from "./DrinkCard.jsx";


function CafeDrinksPage() {
  // Calculate total drinks
  const totalDrinks = drinks.length;

  return (
    <section className="cafe-drinks">

      <h2>Our Cafe Drinks</h2>

      <p className="total-drinks">
        Explore our refreshing drinks
      </p>

      <p>Total Drinks: {totalDrinks}</p>

      {/* Display drinks using map */}
      {drinks.length === 0 ? (
        <p>No drinks available at the moment.</p>
      ) : (
        <div className="drinks-list">
          {drinks.map((drink) => (
            <DrinkCard
              key={drink.id}
              name={drink.name}
              price={drink.price}
              size={drink.size}
              available={drink.available}
              popular={drink.popular}
              image={drink.image}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default CafeDrinksPage;
