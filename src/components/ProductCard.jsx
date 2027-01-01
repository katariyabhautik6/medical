import React from 'react';
import { ScheduleBadge, formatInr } from '../utils/compliance.jsx';

export default function ProductCard({
  product,
  cart,
  onNavigate,
  onAddToCart,
  onUpdateQty
}) {
  const discountPct =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const isRestricted = product.schedule === 'X';
  const cartItem = cart.find((c) => c.id === product.id);

  return (
    <article className={`product-card${isRestricted ? ' is-restricted' : ''}`}>
      <div className="product-card-top-badges">
        <ScheduleBadge schedule={product.schedule} />
        {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
      </div>

      <div
        className="product-img-wrap"
        role="button"
        tabIndex={0}
        aria-label={`View ${product.name}`}
        onClick={() => onNavigate(`/product/${product.id}`)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNavigate(`/product/${product.id}`);
          }
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            if (product.fallbackImage && e.currentTarget.dataset.fbApplied !== '1') {
              e.currentTarget.dataset.fbApplied = '1';
              e.currentTarget.src = product.fallbackImage;
            }
          }}
        />
        <span className="quick-view-pill">View</span>
      </div>

      <h3
        className="product-title"
        onClick={() => onNavigate(`/product/${product.id}`)}
      >
        {product.name}
      </h3>
      <p
        className="product-salt"
        style={{ minHeight: 'auto', WebkitLineClamp: 1 }}
      >
        {product.packSize} · {product.brand}
      </p>

      <div className="product-card-footer">
        <div className="price-stack">
          <span className="price-current">{formatInr(product.price)}</span>
          <span className="price-mrp">
            {product.mrp > product.price && <s>{formatInr(product.mrp)}</s>}
            MRP
          </span>
        </div>

        {isRestricted ? (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled
            title="Schedule X drugs cannot be sold online"
          >
            In-Store Only
          </button>
        ) : cartItem ? (
          <div className="qty-stepper" aria-label={`Cart quantity for ${product.name}`}>
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => onUpdateQty(product.id, -1)}
            >
              −
            </button>
            <span>{cartItem.qty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={(e) => onAddToCart(product.id, undefined, e.currentTarget, true)}
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={(e) => onAddToCart(product.id, undefined, e.currentTarget)}
          >
            Add
          </button>
        )}
      </div>
    </article>
  );
}
