import '../styles/ShoppingItem.css'
import '../styles/SneakerItem.css'
import CustomerReview from './CustomerReview';
function SneakerItem({ nom, marque, prix, style, esthetique, confort ,image, bestSeller=false}) { 
  // Direct destructuring of props
  return (
    <div className={`sneaker-item ${bestSeller ? 'best-seller' : ''}`}>
      if ({bestSeller}) {
        <div className = 'sneaker-item best-seller'>
          {bestSeller && <span className="best-seller-badge">Top vente</span>}
          <img src={image} className="sneaker-image" description />
        </div>
        
      } else{
        <div className="sneaker-item">
          <img src={image} className="sneaker-image" description />
          </div>
      }
      <h3>{nom}</h3>
      <p className="sneaker-brand">{marque}</p>
      <p className="sneaker-price">{prix} €</p>
      <p className="sneaker-style">{style}</p>
      <div className="sneeaker-review">
        <CustomerReview reviewType='esthétisme' scaleValue={esthetique} />
        <CustomerReview reviewType='confort' scaleValue={confort} />
      </div>
    </div>
  );
}

export default SneakerItem;
