import { useState } from "react";

function formatPrice(price) {
  return `${price} DKK`;
}

// Destructuring: { name, price } instead of props.name and props.price
export default function ProductCard({ name, category, price, image, stock }) {
  const [isFavorite, setIsFavorite] = useState(false);

  function handleFavoriteClick() {
    setIsFavorite(!isFavorite);
  }

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img className="product-card__image" src={image} alt={name} />
        {stock === 0 && <span className="product-card__badge">Sold out</span>}
        {/* onClick={handleFavoriteClick} passes the function. handleFavoriteClick() would call it right away. */}
        <button
          className="product-card__favorite"
          type="button"
          aria-label="Add to favorites"
          aria-pressed={isFavorite}
          onClick={handleFavoriteClick}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"
              fill={isFavorite ? "currentColor" : "none"}
            />
          </svg>
        </button>
      </div>
      <p className="product-card__category">{category}</p>
      <h2 className="product-card__name">{name}</h2>
      <p className="product-card__price">{formatPrice(price)}</p>
    </article>
  );
}
