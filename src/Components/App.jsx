import { useState, useEffect } from 'react';
import Banner from './Banner';
import '../styles/App.css';
import ShoppingList from './ShoppingList';
import Cart from './Cart';

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (sneaker) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === sneaker.id);

      if (existingItem) {
        // Si l'article existe, on met à jour sa quantité
        return prevCart.map(item =>
          item.id === sneaker.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Sinon, on l'ajoute avec une quantité de 1
        return [...prevCart, { ...sneaker, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) =>
      prevCart
        .map(item =>
          item.id === itemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  return (
    <div className="App">
      <Banner />
      <ShoppingList onAddToCart={addToCart} />
      <Cart
        cartItems={cart}
        onRemoveFromCart={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  );
}

export default App;
