import { sneakersList } from '../datas/sneakersList';
import SneakerItem from './SneakerItem';
import '../styles/ShoppingList.css'

function ShoppingList() {
  return (
    <div className="shopping-list">
      <h2>Nos Sneakers(FATHALLAH Yassin)</h2>
      <div className="sneakers-grid">
        {sneakersList.map((sneaker) => (
          <SneakerItem
            key={sneaker.id}
            
            nom={sneaker.nom}       // Prop "nom" passed to child
            marque={sneaker.marque} // Prop "marque" passed to child
            prix={sneaker.prix}     // Prop "prix" passed to child
            style={sneaker.style}   // Prop "style" passed to child
            esthetique={sneaker.esthetique}
            confort={sneaker.confort}
            image={sneaker.Image}
            bestSeller={sneaker.bestSeller}
          />
        ))}
      </div>
    </div>
  );
}

export default ShoppingList;
