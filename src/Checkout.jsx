import React from 'react';
import { useCart } from './CartContext';
import './Checkout.css';

const Checkout = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    itemsTotal
  } = useCart();

  const delivery = 3.5;
  const total = itemsTotal + delivery;

  return (
    <div style={{ display: 'flex', gap: '32px', marginTop: '40px' }}>

      <div style={{ flex: 2 }}>
        <h3>Complete seu pedido</h3>
        <div style={styles.card}>
          <p>📍 Endereço de Entrega</p>

          <div style={styles.formGrid}>
            <input placeholder="CEP" style={{ gridColumn: 'span 3' }} />
            <input placeholder="Rua" style={{ gridColumn: 'span 3' }} />
            <input placeholder="Número" />
            <input placeholder="Complemento" style={{ gridColumn: 'span 2' }} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <h3>Cafés selecionados</h3>

        <div style={{ ...styles.card, borderRadius: '6px 44px' }}>

          {cart.length === 0 && <p>Carrinho vazio</p>}

          {cart.map(item => (
            <div key={item.id} style={styles.cartItem}>

              <img
                // src="https://i.imgur.com/8m5545X.png"
                width="64"
                alt=""
              />

              <div>
                <p>{item.name}</p>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>+</button>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remover
                  </button>
                </div>
              </div>

              <strong>
                R$ {(item.price * item.quantity).toFixed(2)}
              </strong>

            </div>
          ))}

          <hr />

          <div style={styles.summary}>
            <p>
              Total de itens
              <span> R$ {itemsTotal.toFixed(2)}</span>
            </p>

            <p>
              Entrega
              <span> R$ {delivery.toFixed(2)}</span>
            </p>

            <h4 style={{ fontSize: '20px' }}>
              Total
              <span> R$ {total.toFixed(2)}</span>
            
            </h4>
          </div>

          <button style={styles.confirmBtn}>
            CONFIRMAR PEDIDO
          </button>

        </div>
      </div>
    </div>
  );
};


const styles = {
  card: {
    backgroundColor: '#F3F2F2',
    padding: '40px',
    borderRadius: '6px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '12px'
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  confirmBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#DBAC2C',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    marginTop: '24px'
  },
  summary: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }
};

export default Checkout;
