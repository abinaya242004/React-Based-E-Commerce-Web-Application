import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p className="empty-cart">Cart is empty</p> :
        <div className="cart-items">
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt={item.title} className="cart-item-img"/>
              <div className="cart-item-info">
                <h4>{item.title}</h4>
                <p>Price: ${item.price}</p>
                <div className="quantity">
                  Quantity: 
                  <input type="number" min="1" value={item.quantity} 
                    onChange={e => updateQuantity(index, Number(e.target.value))} />
                </div>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
        </div>
      }
      {cart.length > 0 && <h3 className="total-price">Total: ${totalPrice.toFixed(2)}</h3>}
    </div>
  );
};

export default Cart;
