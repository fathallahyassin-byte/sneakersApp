import '../styles/Cart.css';

function Cart({ cartItems, onRemoveFromCart, onClearCart }) {
  const totalItems = cartItems.reduce((sum, item) =>
    sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) =>
    sum + (item.prix * item.quantity), 0);

  const handleRemoveFromCart = (id) => {
    console.log('Suppression de', id);
    onRemoveFromCart(id);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>Mon Panier (0)</h2>
        <p>Votre panier est vide.</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Mon Panier ({totalItems})</h2>
      </div>

      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id || item.nom} className="cart-item">
            <img
              src={item.image}
              alt={item.nom}
              className="cart-item-image"
            />
            <div className="cart-item-details">
              <h4>{item.nom}</h4>
              <p>{item.marque}</p>
              <p>Quantité : {item.quantity}</p>
              <button onClick={() => handleRemoveFromCart(item.id)}>
                Retirer
              </button>

              <p className="cart-item-price">
                {(item.prix * item.quantity).toFixed(2)}€
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total : {totalPrice.toFixed(2)}€</h3>
      </div>
<button onClick={() => {
  if(window.confirm("Confirmer la suppression de tous les articles ?")) {
    onClearCart();
  }
}}>
  Vider le panier
</button>

    </div>
  );
}

export default Cart;
