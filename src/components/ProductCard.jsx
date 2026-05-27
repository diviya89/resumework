import { useState } from 'react';

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { id, name, price, originalPrice, image, rating, reviewCount, badge } = product;
  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : null;

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        {badge && <span className="product-card__badge">{badge}</span>}
        {discount && <span className="product-card__discount">-{discount}%</span>}
        <img
          src={imageError ? '/placeholder.png' : image}
          alt={name}
          className="product-card__image"
          onError={() => setImageError(true)}
        />
        <button
          className={`product-card__wishlist ${isWishlisted ? 'active' : ''}`}
          onClick={() => setIsWishlisted(prev => !prev)}
          aria-label="Add to wishlist"
        >
          ♡
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>

        <div className="product-card__rating">
          <span className="product-card__stars">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</span>
          <span className="product-card__review-count">({reviewCount})</span>
        </div>

        <div className="product-card__pricing">
          <span className="product-card__price">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="product-card__original-price">${originalPrice.toFixed(2)}</span>
          )}
        </div>

        <button className="product-card__add-to-cart" onClick={() => {}}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
