"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag, Plus, Minus, Trash2, Check, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Mandi", "Starters", "Desserts", "Beverages"];

const menuData = [
  {
    id: "mandi-1",
    name: "Royal Mutton Mandi",
    category: "Mandi",
    price: 849,
    desc: "Tender, slow-roasted lamb served over beautifully spiced aromatic basmati rice with specialized Yemeni sauces.",
    img: "/images/grand.png",
  },
  {
    id: "mandi-2",
    name: "Sultani Chicken Mandi",
    category: "Mandi",
    price: 499,
    desc: "Marinated overnight in local Arabic spices, smoke-roasted to absolute perfection over traditional charcoal.",
    img: "/images/sultani-chicken-mandi.png",
  },
  {
    id: "starter-1",
    name: "Crispy Falafel Platter",
    category: "Starters",
    price: 249,
    desc: "Golden-fried spiced chickpea croquettes served with fresh garlic tahini dip and traditional flatbread.",
    img: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "starter-2",
    name: "Premium Hummus & Olive Oil",
    category: "Starters",
    price: 199,
    desc: "Silky, hand-ground chickpea puree blended with premium tahini, organic olive oil, and fresh warm flatbreads.",
    img: "https://images.unsplash.com/photo-1577906096429-f73ae1731240?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "dessert-1",
    name: "Golden Kunafa Saffron",
    category: "Desserts",
    price: 299,
    desc: "Crispy shredded pastry soaked in sweet saffron syrup, layered with traditional warm stretchy cheese.",
    img: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "beverage-1",
    name: "Arabic Mint Lemonade",
    category: "Beverages",
    price: 129,
    desc: "Crisp and cooling squeezed lemon juice infused with freshly crushed local garden mint and light honey sweetener.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=400&auto=format&fit=crop",
  },
];

export default function MenuPage() {
  const router = useRouter();

  useEffect(() => {
    // If accessed directly on `/menu`, redirect to `/#menu` on homepage
    router.replace("/#menu");
  }, [router]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const { addToCart, cart, updateQuantity, removeFromCart, clearCart, cartTotal, cartCount } = useCart();

  const filteredMenu = menuData.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: { id: string; name: string; price: number; img: string }) => {
    addToCart({ id: item.id, name: item.name, price: item.price, image_url: item.img });
    setAddedItem(item.id);
    setTimeout(() => setAddedItem(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">The Royal Kitchen</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Exquisite Culinary Menu</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gold-gradient text-royal-dark font-bold"
                    : "bg-royal-charcoal/60 border border-royal-gold/10 text-gray-400 hover:border-royal-gold/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-royal-charcoal/80 border border-royal-gold/15 focus:border-royal-gold rounded-full px-5 py-3 pl-12 text-white text-sm outline-none transition-colors"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-royal-gold" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredMenu.map((dish) => (
            <div
              key={dish.id}
              className="glass-panel glass-panel-hover rounded-xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative h-52 w-full">
                <Image src={dish.img} alt={dish.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                <span className="absolute bottom-4 right-4 bg-royal-charcoal text-royal-gold border border-royal-gold/15 px-2 py-0.5 rounded text-xs font-bold font-serif">
                  {formatPrice(dish.price)}
                </span>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-royal-gold transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{dish.desc}</p>
                </div>
                <button
                  onClick={() => handleAddToCart(dish)}
                  className="w-full bg-royal-charcoal/60 border border-royal-gold/25 hover:border-royal-gold text-white hover:text-royal-gold text-xs uppercase tracking-wider py-3 rounded transition-all duration-300 flex items-center justify-center gap-2 font-bold"
                >
                  {addedItem === dish.id ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" /> Added to Order
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Add to Order
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {cartCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 left-6 z-40 bg-gold-gradient text-royal-dark p-4 rounded-full shadow-2xl flex items-center gap-2 cursor-pointer gold-glow hover:scale-105 transition-transform"
        >
          <ShoppingBag className="w-6 h-6 fill-current" />
          <span className="font-bold text-sm bg-royal-dark text-royal-gold px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        </button>
      )}

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-royal-charcoal z-50 shadow-2xl border-l border-royal-gold/15 flex flex-col justify-between"
            >
              <div className="p-6 border-b border-royal-gold/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-royal-gold" />
                  <h3 className="font-serif font-bold text-lg text-white">Your Royal Order</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-white uppercase text-xs tracking-widest font-bold"
                >
                  Close
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500 text-sm">
                    Your shopping cart is currently empty.
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 border-b border-gray-800/40 pb-4"
                    >
                      <div className="relative h-14 w-14 rounded-md overflow-hidden shrink-0 border border-royal-gold/10">
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-xs font-semibold text-white truncate max-w-[180px]">
                          {item.name}
                        </h4>
                        <span className="text-xs text-royal-gold font-bold">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-royal-dark border border-royal-gold/10 px-2 py-1 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-gray-400 hover:text-royal-gold"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-400 hover:text-royal-gold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-royal-dark border-t border-royal-gold/10 space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-300">
                    <span>Subtotal</span>
                    <span className="font-bold text-white">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 border-b border-gray-800 pb-3">
                    <span>Packaging & Delivery</span>
                    <span>Free</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-white pt-2">
                    <span className="font-serif">Total Amount</span>
                    <span className="text-royal-gold">{formatPrice(cartTotal)}</span>
                  </div>
                  <button
                    onClick={() => {
                      alert("Your Order has been sent directly to the Royal Kitchen! Preparing now.");
                      clearCart();
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-gold-gradient text-royal-dark font-bold uppercase tracking-widest text-xs py-4 rounded shadow-xl hover:opacity-95 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Send to Royal Kitchen <Sparkles className="w-4 h-4 fill-current" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
