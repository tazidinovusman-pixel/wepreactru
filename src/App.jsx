
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { ShoppingCart, MapPin, User, Trash2 } from 'lucide-react';
import './App.css';

import coffee1 from "../src/assets/cip.png";
import cofe from "../src/assets/cofe.png";
import nn from "../src/assets/nn.png";
import coffee2 from "../src/assets/cop.png";
import coffee3 from "../src/assets/copp.png";
import coffee4 from "../src/assets/americano.png";
import coffee5 from "../src/assets/m.png";
import coffee6 from "../src/assets/mm.png";
import coffee7 from "../src/assets/mmm.png";
import coffee8 from "../src/assets/m1.png";
import logo from "../src/assets/logo.svg";
import kart from "../src/assets/kart.svg";
import v from "../src/assets/v.svg";



// --- КАРТОЧКА КОФЕ ---
const CoffeeCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className="coffee-card">
      <img
        src={item.image}
        alt={item.name}
        className="coffee-img"
      />

      <span className="tag">Tradicional</span>
      <h3 className="coffee-title">{item.name}</h3>

      <p className="coffee-desc">
        O tradicional café feito com água quente e grãos moídos
      </p>

      <div className="card-footer">
        <div className="price">
          R$ <strong>{item.price.toFixed(2)}</strong>
        </div>

        <button
          className="buy-btn"
          onClick={() => addToCart(item)}
        >
          <ShoppingCart size={20} color="white" fill="white" />
        </button>
      </div>
    </div>
  );
};


// --- ГЛАВНАЯ СТРАНИЦА ---
const Home = () => {
  const coffees = [
    { id: 1, name: 'Expresso Tradicional', price: 50, image: coffee1 },
    { id: 2, name: 'Expresso Americano', price: 34.00, image: coffee2 },
    { id: 3, name: 'Expresso Cremoso', price: 50.90, image: coffee3 },
    { id: 4, name: 'Expresso Gelado', price: 34.90, image: coffee4 },
    { id: 5, name: 'Expresso ', price: 37, image: coffee5 },
    { id: 6, name: ' Gelado', price: 23, image: coffee6},
    { id: 7, name: 'Expresso Gel', price: 28, image: coffee7 },
    { id: 8, name: 'esso Gelado', price: 16, image: coffee8 },
  ];

  return (
    <div className="home-container">
      <br />
       <div style={{display:"flex",gap:"290px"} }>
      <h2 className="section-title">Encontre o café perfeito <br /> para qualquer hora do dia <br /> <br />
      <img width={380} src={nn} alt="" /></h2>
  <img width={330} src={cofe} alt="" />
 </div>
 <br />
 <br />

      <div className="coffee-grid">
        {coffees.map(c => (
          <CoffeeCard key={c.id} item={c} />
        ))}
      </div>
    </div>
  );
};


// --- КОРЗИНА ---
const Checkout = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    itemsTotal,
    confirmBtn
  } = useCart();

  const delivery = 3.5;
  const total = itemsTotal + delivery;

  return (
    <div style={{ display: 'flex', gap: '32px', marginTop: '40px' }}>

      <div style={{ flex: 1 }}>
        <h3>Cafés selecionados</h3>

        <div className="modal-content" style={{ borderRadius: '6px 44px' }}>

          {cart.length === 0 && <p>Carrinho vazio</p>}

          {cart.map(item => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '20px'
              }}
            >
              <img
                src={item.image}
                width="60"
                alt=""
              />

              <div>
                <p>{item.name}</p>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <button style={{color:"purple", borderColor:"white"}} onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button style={{color:"purple",borderColor:"white"}} onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>

                  <button style={{borderColor:"white", display:"flex"}} className='vite' onClick={() => removeFromCart(item.id)}>
                    <img  src={v}alt="" /> Romover
                  </button>

                </div>
              </div>

              <strong style={{ marginLeft: 'auto' }}>
                R$ {(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <hr />

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Total de itens</span>
            <span>R$ {itemsTotal.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Entrega(доставка)</span>
            <span>R$ {delivery.toFixed(2)}</span>
          </div>



          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>

          </div>
          <button className="confirm-btn" style={{ marginTop: '24px' }} > CONFIRMAR PEDIDO </button>

        </div>
      </div>
    </div>
  );
};


// --- МОДАЛКА ПРОФИЛЯ ---
const ProfileModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={e => e.stopPropagation()}
      >
        <h2>Войти в профиль</h2>
        <input type="email" placeholder="Gmail / Логин" />
        <input type="password" placeholder="Пароль" />
        <button className="confirm-btn">СОХРАНИТЬ</button>
        <button onClick={onClose}>Отмена</button>
      </div>
    </div>
  );
};


// --- ГЛАВНЫЙ APP ---
export default function App() {
  const [isProfileOpen, setProfileOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <Router>
      <header className="header">

        <Link to="/" style={{ textDecoration: 'none' }}>
         <img src={logo} alt="" /> 
        </Link>

        <div className="nav-actions">

          <div className="location-tag">
           <img src={kart} alt="" />
            Porto Alegre, RS
          </div>

          <Link to="/checkout" className="cart-btn">
            <ShoppingCart size={20} fill="#C47F17" color="#C47F17" />
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>

          <button
            onClick={() => setProfileOpen(true)}
            className="cart-btn"
            style={{ background: '#EBE5F9' }}
          >
            <User size={20} color="#4B2995" />
          </button>

        </div>
      </header>

      <div style={{ padding: '0 10%' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </Router>
  );
}
