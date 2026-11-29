
import Avatar from "./Avatar";

function ReviewCard({ name, comment, rating }) {
  return (
    <div className="review-card">
      <Avatar />

      <h3>{name}</h3>

      {/* Display stars according to rating */}
      <div className="review-stars">
        {"★".repeat(rating)}
      </div>

      <p>{comment}</p>
    </div>
  );
}

export default ReviewCard;
