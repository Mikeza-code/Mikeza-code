import React, { useMemo, useState } from "react";
import { ShoppingCart, Flame, Pepper, Search, Plus, Minus, Trash2, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// -----------------------------
// CONFIG – change these easily
// -----------------------------
const CURRENCY = "R"; // South African Rand
const DEFAULT_PHONE = "27XXXXXXXXX"; // 👈 Replace with your WhatsApp number, e.g. 2761xxxxxxx (no +)
const DEFAULT_PRICE = 80; // per bottle price (you can override per product below)

// -----------------------------
// PRODUCT DATA (from your labels)
// -----------------------------
const PRODUCTS = [
  {
    sku: "friendly-fire",
    name: "Friendly Fire (Garlic & Herb)",
    price: 80,
    heat: 2,
    description:
      "It's called Friendly Fire for a reason — flavour first, then a gentle burn that keeps you smiling. A perfect mix of garlic, herbs, and just the right spark of chilli.",
    ingredients:
      "Chilli, peppers, onions, spice, vinegar, tomato, garlic, ginger.",
    tag: "Garlic & Herb",
  },
  {
    sku: "original-mild",
    name: "Original Mild",
    price: 80,
    heat: 2,
    description:
      "Smooth and balanced with a gentle kick. Mike's Hot Bite Original Mild blends fresh chillies, ripe peppers, and bold spices for everyday heat that everyone can enjoy.",
    ingredients:
      "Chilli, peppers, onions, spice, vinegar, tomato, garlic, ginger.",
    tag: "Everyday",
  },
  {
    sku: "habanero",
    name: "Habanero",
    price: 80,
    heat: 4,
    description:
      "Intense and flavourful, the Habanero brings a fiery kick balanced with natural sweetness. Crafted from ripe habanero peppers, fresh onions, and spices — bold as its bite.",
    ingredients:
      "Chilli, peppers, onions, spice, vinegar, tomato, garlic, ginger.",
    tag: "Hot",
  },
  {
    sku: "lava-masala",
    name: "Lava Masala",
    price: 80,
    heat: 4,
    description:
      "Bursting with curry spices and vibrant heat, Lava Masala delivers bold flavour and smooth texture in every drop — a perfect balance of warmth, richness, and intensity.",
    ingredients:
      "Chilli, peppers, onions, spice, vinegar, tomato, garlic, ginger.",
    tag: "Curry",
  },
  {
    sku: "chilli-tomato-jam",
    name: "Chilli Tomato Jam",
    price: 80,
    heat: 1,
    description:
      "Slow‑cooked tomatoes, chillies, and sugar for that homemade touch. A sweet‑and‑spicy jam that turns every meal into something special.",
    ingredients:
      "Sugar, tomato, apple, lemon, ginger, vinegar, chilli.",
    tag: "Sweet & Spicy",
  },
  {
    sku: "tomato-jam",
    name: "Tomato Jam",
    price: 80,
    heat: 0,
    description:
      "A rich, sweet, tangy jam made from ripe tomatoes, sugar, lemon, and fresh ginger. Perfect with cheese, meats, or as a spread on bread — pure flavour in every bite.",
    ingredients:
      "Sugar, tomato, apple, lemon, ginger.",
    tag: "Sweet",
  },
];

// Utility: format price
const money = (n:number) => `${CURRENCY}${n.toFixed(0)}`;

// Heat indicator
function HeatPills({ level }:{ level:number }) {
  const total = 5;
  return (
    <div className="flex items-center gap-1" aria-label={`Heat level ${level} of ${total}`}>
      {new Array(total).fill(0).map((_, i) => (
        <Pepper key={i} className={`h-4 w-4 ${i < level ? "opacity-100" : "opacity-20"}`} />
      ))}
    </div>
  );
}

// Cart logic
type Cart = Record<string, number>; // sku -> qty
function useCart() {
  const [cart, setCart] = useState<Cart>({});
  const add = (sku:string) => setCart((c) => ({ ...c, [sku]: (c[sku] || 0) + 1 }));
  const dec = (sku:string) => setCart((c) => {
    const q = Math.max(0, (c[sku] || 0) - 1);
    const next = { ...c } as Cart;
    if (q === 0) delete next[sku];
    else next[sku] = q;
    return next;
  });
  const remove = (sku:string) => setCart((c) => {
    const next = { ...c } as Cart; delete next[sku]; return next;
  });
  const clear = () => setCart({});
  const items = useMemo(() => Object.entries(cart).map(([sku, qty]) => ({
    product: PRODUCTS.find(p => p.sku === sku)!,
    qty,
    line: PRODUCTS.find(p => p.sku === sku)!.price * qty,
  })), [cart]);
  const total = useMemo(() => items.reduce((s, i) => s + i.line, 0), [items]);
  return { cart, items, total, add, dec, remove, clear };
}

function Header({ onOpenCart }:{ onOpenCart: () => void }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-black/80 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐂</span>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-orange-400">Mike's Hot Bite</h1>
          <Badge className="ml-2 bg-green-600">Made in South Africa 🇿🇦</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="gap-2" onClick={onOpenCart}>
            <ShoppingCart className="h-5 w-5" /> Cart
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-b from-black to-zinc-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Small‑batch chilli sauces & jams.
          </h2>
          <p className="mt-4 text-zinc-300 md:text-lg">
            Built from fresh ingredients, bold flavour, and the signature Mike's Hot Bite bull.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Badge className="bg-orange-500"><Flame className="h-4 w-4 mr-1"/> Heat for every palate</Badge>
            <Badge className="bg-emerald-600">Preservative‑free</Badge>
          </div>
        </div>
        <div className="bg-zinc-800/40 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-7xl">🌶️</div>
          <p className="mt-2 text-sm text-zinc-300">Add a bottle (or three) to your cart and order via WhatsApp in seconds.</p>
        </div>
      </div>
    </section>
  );
}

function Catalogue({ onAdd }:{ onAdd: (sku:string)=>void }) {
  const [q, setQ] = useState("");
  const results = useMemo(() =>
    PRODUCTS.filter(p =>
      [p.name, p.tag, p.description].join(" ").toLowerCase().includes(q.toLowerCase())
    ),
  [q]);
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold">Shop the range</h3>
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"/>
          <Input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search flavour, e.g. habanero" className="pl-8"/>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {results.map(p => (
          <Card key={p.sku} className="border-zinc-800 bg-zinc-900 text-zinc-100">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="font-bold tracking-tight text-orange-400">{p.name}</span>
                <Badge className="bg-zinc-800 text-zinc-200">{money(p.price)}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm"><Flame className="h-4 w-4"/><HeatPills level={p.heat}/></div>
                <Badge variant="secondary" className="bg-emerald-700 text-white">{p.tag}</Badge>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{p.description}</p>
              <p className="text-xs text-zinc-400"><span className="font-semibold text-zinc-300">Ingredients:</span> {p.ingredients}</p>
              <div className="pt-2">
                <Button className="w-full gap-2" onClick={()=>onAdd(p.sku)}>
                  <Plus className="h-4 w-4"/> Add to cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function CartDrawer({ open, onClose, model }:{ open:boolean; onClose:()=>void; model: ReturnType<typeof useCart>; }){
  const { items, add, dec, remove, total, clear } = model;
  const checkoutText = useMemo(() => {
    const lines = items.map(i => `• ${i.product.name} x${i.qty} — ${CURRENCY}${i.product.price * i.qty}`).join("%0A");
    return `Hi! I'd like to order:%0A${lines}%0A%0ATotal: ${CURRENCY}${total}.`;
  }, [items, total]);
  const wa = `https://wa.me/${DEFAULT_PHONE}?text=${checkoutText}`;
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 bg-black/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose}/>
      <div className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-zinc-950 text-zinc-100 shadow-xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2"><ShoppingCart className="h-5 w-5"/><span className="font-semibold">Your Cart</span></div>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
        <div className="p-4 space-y-3 overflow-y-auto h-[calc(100%-200px)]">
          {items.length === 0 ? (
            <p className="text-sm text-zinc-400">Your cart is empty. Add some bottles!</p>
          ) : items.map(({ product, qty, line }) => (
            <div key={product.sku} className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-3">
              <div>
                <div className="font-medium text-orange-400">{product.name}</div>
                <div className="text-xs text-zinc-400">{money(product.price)} each</div>
                <div className="mt-1 flex items-center gap-2">
                  <Button size="icon" variant="secondary" onClick={()=>dec(product.sku)}><Minus className="h-4 w-4"/></Button>
                  <span className="text-sm w-6 text-center">{qty}</span>
                  <Button size="icon" onClick={()=>add(product.sku)}><Plus className="h-4 w-4"/></Button>
                  <Button variant="ghost" size="icon" onClick={()=>remove(product.sku)} title="Remove"><Trash2 className="h-4 w-4"/></Button>
                </div>
              </div>
              <div className="text-right font-semibold">{money(line)}</div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">Subtotal</span>
            <span className="text-lg font-bold">{money(total)}</span>
          </div>
          <div className="text-xs text-zinc-500">Delivery and payment will be confirmed on WhatsApp. No payment is taken on the site.</div>
          <div className="flex gap-2">
            <Button className="w-full gap-2" asChild>
              <a href={wa} target="_blank" rel="noreferrer">
                <Phone className="h-4 w-4"/> Order on WhatsApp
              </a>
            </Button>
            <Button variant="secondary" onClick={clear}>Clear</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer(){
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-3 gap-6">
        <div>
          <div className="font-bold text-orange-400">Mike's Hot Bite</div>
          <p className="text-sm mt-2">Hand‑crafted sauces and jams. Shake well before use. Keep refrigerated after opening.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <p className="text-sm">WhatsApp: {DEFAULT_PHONE.replace("27", "+27 ")}</p>
          <p className="text-sm">Email: orders@mikeshotbite.example</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Legal</div>
          <p className="text-sm">© {new Date().getFullYear()} Mike's Hot Bite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Storefront(){
  const cart = useCart();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header onOpenCart={() => setOpen(true)} />
      <Hero />
      <Catalogue onAdd={(sku)=>{ cart.add(sku); setOpen(true); }} />

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6 flex flex-col md:flex-row items-center gap-4 justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-500"/>
              <p className="text-sm text-zinc-300">
                Want this live on your domain with online card payments? Add a payment provider (PayFast/PayStack) later — the code is set up to extend easily.
              </p>
            </div>
            <div className="text-sm text-zinc-400">Edit phone, prices, and copy in <code>PRODUCTS</code> above.</div>
          </CardContent>
        </Card>
      </section>

      <Footer />

      <CartDrawer open={open} onClose={()=>setOpen(false)} model={cart} />
    </div>
  );
}
