function formatPrice(price) {
  return `${price} DKK`;
}

// A component is a function. props is its argument.
export default function ProductCard(props) {
  return (
    <article className="product-card">
      <img className="product-card__image" src={props.image} alt={props.name} />
      <p className="product-card__category">{props.category}</p>
      <h2 className="product-card__name">{props.name}</h2>
      <p className="product-card__price">{formatPrice(props.price)}</p>
    </article>
  );
}
