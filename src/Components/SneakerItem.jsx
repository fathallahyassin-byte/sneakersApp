import { useState } from 'react';
import '../styles/ShoppingItem.css'
import '../styles/SneakerItem.css'
import CustomerReview from './CustomerReview';



function SneakerItem({ sneakerData , onAddToCart}) {
  const [showReviews, setShowReviews] = useState(false); 
  const{ nom, marque, prix, style,esthetique,confort,image, bestSeller=false} = sneakerData ;
  const handleToggleAvis =() => {
  setShowReviews(!showReviews);}
        const handleAddToCart = () => {
        console.log('Données Transmises', sneakerData);
        onAddToCart({ ...sneakerData, quantity: 1 });

}
  return ( 
    
        <div className={`sneaker-item ${bestSeller ? 'best-seller' : ''}`}>
          {bestSeller && <span className="best-seller-badge">Top vente</span>}
          <img src={image} alt={nom || "Image de sneaker"} className="sneaker-image" />

          
      
      <h3>{nom}</h3>
      <p className="sneaker-brand">{marque}</p>
      <p className="sneaker-price">{prix} €</p>
      <p className="sneaker-style">{style}</p>
      <div className="sneeaker-review">
        <button onClick={handleToggleAvis}>{showReviews ? 'Masquer les avis' : 'Voir les avis'}</button>
        {showReviews && (
          <div className="avis-details">
            <CustomerReview reviewType='esthétisme' scaleValue={esthetique} />
            <CustomerReview reviewType='confort' scaleValue={confort} />
          </div>

        )}
                  <div className="sneaker-action">
            <button onClick={handleAddToCart} className="add-to-cart-btn">
              Ajouter au panier
            </button>
            </div>
      </div></div>
  );
}

export default SneakerItem;
