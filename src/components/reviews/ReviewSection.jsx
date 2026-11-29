
import ReviewCard from "./ReviewCard";
import { reviews } from "../data/reviews";

function ReviewSection() {
  // Calculate average rating
  let totalRating = 0;

  for (let i = 0; i < reviews.length; i++) {
    totalRating += reviews[i].rating;
  }

  const averageRating =
    reviews.length > 0
      ? (totalRating / reviews.length).toFixed(1)
      : 0;

  return (
    <section className="review-section" id="reviews">
      <h2>Customer Reviews</h2>

      {/* Display average rating */}
      {reviews.length > 0 && (
        <p className="average-rating">
          Average Rating: ★ {averageRating} / 5
        </p>
      )}

      <div className="reviews-row">
        {/* Display reviews using map */}
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              comment={review.comment}
              rating={review.rating}
            />
          ))
        ) : (
          <p>No reviews available yet.</p>
        )}
      </div>
    </section>
  );
}

export default ReviewSection;
