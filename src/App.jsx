import { useState } from "react";

const WHATSAPP_NUMBER = "56937673851";

const products = [
  { id: 1, name: "Huevos", price: 6500 },
  { id: 2, name: "Maní confitado", price: 7500 },
  { id: 3, name: "Mix frutos secos", price: 5000 },
];

export default function App() {
  const [cart, setCart] = useState({});

  const add = (p) => setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
  const remove = (p) =>
    setCart((c) => ({ ...c, [p.id]: Math.max((c[p.id] || 0) - 1, 0) }));

  const items = products.filter((p) => cart[p.id] > 0);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  const sendWhatsApp = () => {
    let msg = "Hola, quiero hacer este pedido:%0A%0A";
    items.forEach((p) => {
      msg += `- ${p.name} x${cart[p.id]} = $${p.price * cart[p.id]}%0A`;
    });
    msg += `%0ATotal: $${total}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Fruto Manía AMA SPA</h1>

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          {p.name} - ${p.price}
          <button onClick={() => add(p)} style={{ marginLeft: 10 }}>+</button>
          <button onClick={() => remove(p)} style={{ marginLeft: 5 }}>-</button>
        </div>
      ))}

      <h2>Total: ${total}</h2>

      <button onClick={sendWhatsApp}>
        Pedir por WhatsApp
      </button>
    </div>
  );
}
