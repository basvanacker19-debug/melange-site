import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const PRODUCTS = [
  { id: 1, name: "Croissant", price: 2.8 },
  { id: 2, name: "Pain au Chocolat", price: 3.2 },
  { id: 3, name: "Desembrood", price: 4.5 },
  { id: 4, name: "Fraisier", price: 18 },
  { id: 5, name: "Millefeuille", price: 5.5 },
  { id: 6, name: "Ontbijtbox", price: 24 }
];

export default function MelangeWebshop() {
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen font-serif">

      {/* NAV */}
      <div className="flex justify-between items-center p-6">
        <h1 className="text-xl">Mélange</h1>
        <Button onClick={() => setOpenCart(true)}>Cart ({cart.length})</Button>
      </div>

      {/* HERO */}
      <section className="text-center py-20 px-6">
        <h1 className="text-6xl mb-6">Bestel jouw favorieten</h1>
        <p className="text-gray-400">Vers. Ambachtelijk. Klaar bij afhaling.</p>
      </section>

      {/* PRODUCTS */}
      <section className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto pb-20">
        {PRODUCTS.map((product) => (
          <motion.div key={product.id} whileHover={{ scale: 1.05 }}>
            <Card className="bg-zinc-900 border border-zinc-800 hover:border-[#C9A84C]">
              <CardContent className="p-6">
                <h3 className="text-xl mb-2">{product.name}</h3>
                <p className="text-gray-400 mb-4">€{product.price}</p>
                <Button onClick={() => addToCart(product)}>
                  Voeg toe
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* CART SIDEBAR */}
      {openCart && (
        <div className="fixed top-0 right-0 w-80 h-full bg-black border-l border-zinc-800 p-6 z-50">
          <h2 className="text-2xl mb-6">Jouw bestelling</h2>

          {cart.length === 0 && <p className="text-gray-400">Leeg</p>}

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-4">
              <span>{item.name} x{item.qty}</span>
              <span>€{(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <div className="border-t border-zinc-700 pt-4 mt-4">
            <p className="mb-4">Totaal: €{total.toFixed(2)}</p>
            <Button className="w-full mb-2">Afrekenen</Button>
            <Button variant="outline" onClick={() => setOpenCart(false)} className="w-full">Sluiten</Button>
          </div>
        </div>
      )}

      {/* CHECKOUT */}
      {cart.length > 0 && (
        <section className="px-6 max-w-3xl mx-auto pb-20">
          <h2 className="text-4xl mb-6">Afrekenen</h2>

          <form className="grid gap-4">
            <input placeholder="Naam" className="p-4 bg-zinc-900" />
            <input placeholder="Email" className="p-4 bg-zinc-900" />
            <input placeholder="Afhaalmoment" className="p-4 bg-zinc-900" />
            <Button className="py-6">Bestelling plaatsen</Button>
          </form>
        </section>
      )}

      <footer className="text-center py-10 text-gray-500 text-sm">
        © Mélange Kapelle-op-den-Bos
      </footer>
    </div>
  );
}
