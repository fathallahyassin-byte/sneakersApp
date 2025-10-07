import { useState } from 'react';
import '../styles/ShoppingItem.css';
import '../styles/SneakerItem.css';
import CustomerReview from './CustomerReview';

function SneakerItem({ sneakerData, onAddToCart }) {
  const [showReviews, setShowReviews] = useState(false);
  const {
    nom,
    marque,
    prix,
    style,
    esthetique,
    confort,
    image,
    bestSeller = false,
  } = sneakerData;

  const handleToggleAvis = () => {
    setShowReviews(!showReviews);
  };

  const handleAddToCart = () => {
    onAddToCart({ ...sneakerData, quantity: 1 });
  };

  return (
    <div className={`sneaker-item ${bestSeller ? 'best-seller' : ''}`}>
      {bestSeller && <span className="best-seller-badge">Top vente</span>}
      <img
        src={image}
        alt={nom || 'Image de sneaker'}
        className="sneaker-image"
      />
      <h3>{nom}</h3>
      <p className="sneaker-brand">{marque}</p>
      <p className="sneaker-price">{prix} €</p>
      <p className="sneaker-style">{style}</p>

      <div className="sneaker-review">
        <button
          onClick={handleToggleAvis}
          aria-pressed={showReviews}
          type="button"
        >
          {showReviews ? 'Masquer les avis' : 'Voir les avis'}
        </button>
        {showReviews && (
          <div className="avis-details">
            <CustomerReview reviewType="esthétisme" scaleValue={esthetique} />
            <CustomerReview reviewType="confort" scaleValue={confort} />
          </div>
        )}
      </div>

      <div className="sneaker-action">
        <button onClick={handleAddToCart} className="add-to-cart-btn" type="button">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}

export default SneakerItem;
