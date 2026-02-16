import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const COFFEE_LIST = [
  { id: 1, name: 'Expresso Tradicional', price: 9.90, tag: 'TRADICIONAL', img: '☕' },
  { id: 2, name: 'Expresso Americano', price: 9.90, tag: 'TRADICIONAL', img: '☕' },
  { id: 3, name: 'Expresso Cremoso', price: 9.90, tag: 'TRADICIONAL', img: '☕' },
  
];

const Home = () => {
  const { addToCart } = useCart();

  return (
    <div style={s.container}>
     
      <section style={s.hero}>
        <div style={s.heroText}>
          <h1 style={s.title}>Encontre o café perfeito para qualquer hora do dia</h1>
          <p style={s.subtitle}>Com o Coffee Delivery você recebe seu café onde estiver, a qualquer hora</p>
        </div>
        <div style={s.heroImage}>
          <div style={s.circle}>☕</div>
        </div>
      </section>

      <h2 style={s.sectionTitle}>Nossos cafés</h2>
      <div style={s.grid}>
        {COFFEE_LIST.map(coffee => (
          <div key={coffee.id} style={s.card}>
            <div style={s.coffeeImg}>{coffee.img}</div>
            <span style={s.tag}>{coffee.tag}</span>
            <h3 style={s.coffeeName}>{coffee.name}</h3>
            <p style={s.coffeeDesc}>O tradicional café feito com água quente e grãos moídos</p>
            
            <div style={s.footer}>
              <div style={s.price}>R$ <strong>{coffee.price.toFixed(2)}</strong></div>
              <button onClick={() => addToCart(coffee)} style={s.addBtn}>
                <ShoppingCart size={18} color="white" fill="white" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const s = {
  container: { paddingBottom: '100px' },
  hero: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '92px 0' },
  heroText: { maxWidth: '588px' },
  title: { fontSize: '48px', color: '#272221', lineHeight: '130%', fontWeight: '800' },
  subtitle: { fontSize: '20px', color: '#403937', marginTop: '16px' },
  sectionTitle: { fontSize: '32px', marginBottom: '54px', color: '#403937' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(256px, 1fr))', gap: '40px 32px' },
  card: { 
    backgroundColor: '#F3F2F2', borderRadius: '6px 36px', padding: '20px',
    textAlign: 'center', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center'
  },
  coffeeImg: { fontSize: '60px', marginTop: '-40px', marginBottom: '12px' },
  tag: { backgroundColor: '#F1E9C9', color: '#C47F17', padding: '4px 8px', borderRadius: '100px', fontSize: '10px', fontWeight: 'bold' },
  coffeeName: { fontSize: '20px', color: '#403937', marginTop: '16px' },
  coffeeDesc: { fontSize: '14px', color: '#8D8686', marginTop: '8px' },
  footer: { display: 'flex', alignItems: 'center', gap: '15px', marginTop: '30px', width: '100%', justifyContent: 'center' },
  addBtn: { backgroundColor: '#4B2995', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', transition: '0.2s', ':hover': { backgroundColor: '#8047F8' } }
};

export default Home;