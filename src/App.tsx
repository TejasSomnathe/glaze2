import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Menu, X, Star, Leaf, Award, Shield, ArrowRight, Plus, Minus } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  ingredients: string[];
  benefits: string[];
  skinTypes: string[];
  howToUse: string;
  rating: number;
  reviews: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Niacinamide Radiance Serum",
    price: 45,
    description: "10% Niacinamide to brighten and even skin tone",
    longDescription: "Our dermatologist-formulated serum targets dark spots, redness, and uneven texture for visibly brighter, clearer skin.",
    image: "https://picsum.photos/id/1015/600/600",
    ingredients: ["Niacinamide 10%", "Vitamin B3", "Zinc PCA"],
    benefits: ["Reduces inflammation", "Minimizes pores", "Improves barrier function"],
    skinTypes: ["All Skin Types", "Sensitive"],
    howToUse: "Apply 2-3 drops to clean skin morning and night. Follow with moisturizer.",
    rating: 4.9,
    reviews: 1243,
  },
  {
    id: 2,
    name: "Hyaluronic Acid Hydrator",
    price: 38,
    description: "Multi-molecular weight hydration for all skin layers",
    longDescription: "Intensely hydrates skin while locking in moisture for 72 hours. Plumps fine lines and improves elasticity.",
    image: "https://picsum.photos/id/106/600/600",
    ingredients: ["Hyaluronic Acid", "Glycerin", "Ceramides"],
    benefits: ["Deep hydration", "Plumps skin", "Repairs barrier"],
    skinTypes: ["Dry", "Normal", "Sensitive"],
    howToUse: "Apply generously to face and neck twice daily.",
    rating: 4.8,
    reviews: 876,
  },
  {
    id: 3,
    name: "Salicylic Acid Cleanser",
    price: 32,
    description: "Gentle foaming cleanser with 2% BHA",
    longDescription: "Purifies pores, reduces breakouts and blackheads without stripping skin's natural moisture.",
    image: "https://picsum.photos/id/201/600/600",
    ingredients: ["Salicylic Acid 2%", "Tea Tree", "Aloe Vera"],
    benefits: ["Clears pores", "Controls oil", "Soothes skin"],
    skinTypes: ["Oily", "Combination", "Acne-prone"],
    howToUse: "Massage onto wet skin for 30 seconds. Rinse thoroughly.",
    rating: 4.7,
    reviews: 654,
  },
  {
    id: 4,
    name: "Vitamin C Brightening Cream",
    price: 52,
    description: "15% stabilized Vitamin C for glow",
    longDescription: "Antioxidant-rich cream that brightens, firms and protects against environmental damage.",
    image: "https://picsum.photos/id/133/600/600",
    ingredients: ["Vitamin C 15%", "Ferulic Acid", "Vitamin E"],
    benefits: ["Fades dark spots", "Boosts collagen", "Protects from UV"],
    skinTypes: ["Dull", "Aging", "All"],
    howToUse: "Apply in the morning after cleansing and serum.",
    rating: 4.9,
    reviews: 932,
  },
  {
    id: 5,
    name: "Retinol Renewal Night Oil",
    price: 65,
    description: "Encapsulated retinol 0.5% for gentle renewal",
    longDescription: "Promotes cell turnover while minimizing irritation. Reduces fine lines and improves skin texture.",
    image: "https://picsum.photos/id/160/600/600",
    ingredients: ["Encapsulated Retinol", "Squalane", "Bakuchiol"],
    benefits: ["Smooths wrinkles", "Improves texture", "Fades scars"],
    skinTypes: ["Normal", "Combination"],
    howToUse: "Apply at night. Use SPF during the day.",
    rating: 4.6,
    reviews: 543,
  },
  {
    id: 6,
    name: "Ceramide Barrier Repair Cream",
    price: 48,
    description: "Restores skin barrier with 5 ceramides",
    longDescription: "Rich yet lightweight cream that strengthens skin's protective barrier and soothes irritation.",
    image: "https://picsum.photos/id/180/600/600",
    ingredients: ["Ceramides", "Cholesterol", "Fatty Acids"],
    benefits: ["Repairs barrier", "Reduces sensitivity", "Locks in moisture"],
    skinTypes: ["Dry", "Sensitive", "Eczema-prone"],
    howToUse: "Apply liberally as needed, especially after actives.",
    rating: 5.0,
    reviews: 721,
  },
];

const ingredientsData = [
  { name: "Niacinamide", icon: Leaf, desc: "Brightens & calms", color: "from-amber-400 to-yellow-500" },
  { name: "Hyaluronic Acid", icon: Leaf, desc: "Deep hydration", color: "from-blue-400 to-cyan-500" },
  { name: "Vitamin C", icon: Leaf, desc: "Antioxidant boost", color: "from-orange-400 to-amber-500" },
  { name: "Salicylic Acid", icon: Leaf, desc: "Pore clearing", color: "from-emerald-400 to-teal-500" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Marketing Executive",
    text: "My skin has never looked this good. The niacinamide serum cleared my pigmentation in just 3 weeks.",
    rating: 5,
    image: "https://picsum.photos/id/64/128/128",
  },
  {
    name: "Rahul Kapoor",
    role: "Software Engineer",
    text: "Finally found products that don't irritate my sensitive skin. The barrier cream is a lifesaver.",
    rating: 5,
    image: "https://picsum.photos/id/65/128/128",
  },
  {
    name: "Anika Patel",
    role: "Doctor",
    text: "As a dermatologist myself, I can vouch for the quality and science behind these formulations.",
    rating: 5,
    image: "https://picsum.photos/id/66/128/128",
  },
];

export function App() {
  const [currentView, setCurrentView] = useState<'home' | 'shop'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [orderForm, setOrderForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    quantity: 1,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const currentProduct = selectedProduct || products[0];

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setOrderForm(prev => ({ ...prev, fullName: '', phone: '', email: '' }));
    setIsOrderModalOpen(true);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate sending email
    setTimeout(() => {
      setSubmitting(false);
      setIsOrderModalOpen(false);
      
      const orderDetails = `
        New Order from GlazeDerma Website
        
        Customer: ${orderForm.fullName}
        Phone: ${orderForm.phone}
        Email: ${orderForm.email}
        Address: ${orderForm.address}, ${orderForm.city}, ${orderForm.state} - ${orderForm.pincode}
        Product: ${selectedProduct?.name}
        Quantity: ${orderForm.quantity}
        Notes: ${orderForm.notes || 'None'}
        Order Time: ${new Date().toLocaleString()}
      `;
      
      console.log("ORDER EMAIL WOULD BE SENT:", orderDetails);
      
      toast.success("Order placed successfully! We'll contact you shortly.", {
        duration: 4000,
        position: 'top-center',
      });
      
      // Reset form
      setOrderForm({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        quantity: 1,
        notes: '',
      });
      setSelectedProduct(null);
    }, 1200);
  };

  const updateForm = (field: string, value: string | number) => {
    setOrderForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <Toaster />

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-x-3">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-600 to-cyan-500 rounded-2xl flex items-center justify-center">
                <span className="text-white text-2xl font-light tracking-tighter">G</span>
              </div>
              <div>
                <div className="font-semibold tracking-tighter text-3xl">glaze</div>
                <div className="text-[10px] text-slate-500 -mt-1">DERMA</div>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-x-10 text-sm font-medium">
              <button 
                onClick={() => setCurrentView('home')}
                className={`transition-colors hover:text-teal-600 ${currentView === 'home' ? 'text-teal-600' : 'text-slate-600'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentView('shop')}
                className={`transition-colors hover:text-teal-600 ${currentView === 'shop' ? 'text-teal-600' : 'text-slate-600'}`}
              >
                Shop
              </button>
              <a href="#ingredients" className="text-slate-600 hover:text-teal-600 transition-colors">Science</a>
              <a href="#about" className="text-slate-600 hover:text-teal-600 transition-colors">About</a>
              <a href="#testimonials" className="text-slate-600 hover:text-teal-600 transition-colors">Stories</a>
            </div>

            <div className="flex items-center gap-x-6">
              <button className="flex items-center gap-x-2 text-sm font-medium px-5 py-2.5 rounded-3xl border border-slate-200 hover:bg-slate-50 transition-all active:scale-[0.985]">
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Wishlist</span>
              </button>
              
              <button 
                onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
                className="relative flex items-center justify-center w-11 h-11 rounded-2xl hover:bg-slate-100 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 bg-teal-500 text-white text-[10px] font-mono w-5 h-5 flex items-center justify-center rounded-full">3</div>
              </button>

              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-white"
            >
              <div className="px-6 py-8 flex flex-col gap-y-6 text-lg font-medium">
                <button onClick={() => {setCurrentView('home'); setIsMenuOpen(false);}} className="text-left">Home</button>
                <button onClick={() => {setCurrentView('shop'); setIsMenuOpen(false);}} className="text-left">Shop All</button>
                <a href="#ingredients" onClick={() => setIsMenuOpen(false)} className="text-left">Our Science</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-left">Our Story</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      {currentView === 'home' && (
        <section className="relative h-screen flex items-center bg-[#f8f6f3] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px] opacity-40"></div>
          
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center relative z-10">
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-x-2 px-4 py-1.5 bg-white rounded-3xl text-xs tracking-[0.5px] font-medium border mb-6 shadow-sm">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  DERMATOLOGIST APPROVED
                </div>
                
                <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-6">
                  Science.<br />Skincare.<br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-cyan-500">Radiance.</span>
                </h1>
                
                <p className="max-w-md text-xl text-slate-600 mb-10">
                  Premium dermatology-grade formulations. 
                  Clinically proven ingredients. Visible results.
                </p>

                <div className="flex flex-wrap gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setCurrentView('shop')}
                    className="flex items-center gap-x-3 bg-slate-900 hover:bg-black text-white px-10 py-4 rounded-3xl font-medium text-lg transition-all"
                  >
                    Shop Collection
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                  
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    onClick={() => document.getElementById('ingredients')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-x-3 border-2 border-slate-900 px-9 py-4 rounded-3xl font-medium text-lg hover:bg-white transition-all"
                  >
                    Learn the Science
                  </motion.button>
                </div>

                <div className="mt-16 flex items-center gap-x-8 text-sm">
                  <div className="flex -space-x-4">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-7 h-7 rounded-2xl border-2 border-white overflow-hidden">
                        <img src={`https://picsum.photos/id/6${i}/64/64`} className="object-cover" alt="" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="font-medium">Trusted by 14k+ customers</div>
                    <div className="flex text-amber-400">★★★★★</div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="md:col-span-5 relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "backOut" }}
                className="relative"
              >
                <div className="aspect-square w-full max-w-[520px] mx-auto relative">
                  <img 
                    src="https://picsum.photos/id/1015/800/800" 
                    alt="Hero Product" 
                    className="absolute inset-0 w-full h-full object-cover rounded-[4rem] shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white rounded-3xl shadow-xl p-6 max-w-[220px]">
                    <div className="flex items-center gap-x-4">
                      <div className="text-4xl">✦</div>
                      <div>
                        <div className="text-xs tracking-widest font-mono text-teal-600">NEW</div>
                        <div className="font-semibold text-xl">Radiance Serum</div>
                        <div className="text-emerald-600">$45</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-12 left-1/2 flex flex-col items-center text-xs tracking-widest text-slate-400">
            SCROLL TO EXPLORE
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              ↓
            </motion.div>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS - Shown on both views */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="uppercase text-teal-600 text-xs tracking-[1px] font-medium mb-2">CURATED COLLECTION</div>
            <h2 className="text-5xl font-semibold tracking-tighter">Signature Formulas</h2>
          </div>
          
          {currentView === 'home' && (
            <button 
              onClick={() => setCurrentView('shop')}
              className="hidden md:flex items-center gap-x-2 text-sm font-medium group"
            >
              VIEW ALL 
              <div className="group-hover:translate-x-1 transition">→</div>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -12 }}
              onClick={() => setSelectedProduct(product)}
              className="group bg-white border border-slate-100 rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700"
            >
              <div className="relative h-80 overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-all group-hover:scale-105 duration-700" 
                />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-1 rounded-3xl text-sm font-medium shadow flex items-center gap-1">
                  <Star className="text-amber-400 w-4 h-4 fill-current" /> {product.rating}
                </div>
              </div>
              
              <div className="p-8">
                <div className="font-medium text-xl tracking-tight mb-2">{product.name}</div>
                <div className="text-slate-500 text-[15px] line-clamp-2 mb-6">{product.description}</div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs text-slate-500">STARTING AT</div>
                    <div className="text-4xl font-semibold tracking-tighter">₹{product.price}</div>
                  </div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => { e.stopPropagation(); handleBuyNow(product); }}
                    className="bg-slate-900 text-white text-sm px-8 py-3.5 rounded-2xl flex items-center gap-x-2 hover:bg-teal-700 transition-colors"
                  >
                    BUY NOW
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INGREDIENTS SECTION */}
      <section id="ingredients" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-teal-600 text-sm tracking-widest font-medium mb-3">THE SCIENCE OF BEAUTY</div>
            <h2 className="text-5xl font-semibold tracking-tighter mb-4">Key Ingredients</h2>
            <p className="max-w-md mx-auto text-slate-600">Backed by dermatological research and clinical studies</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ingredientsData.map((ing, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl group hover:shadow-xl transition-all"
              >
                <div className={`w-20 h-20 mb-8 rounded-2xl bg-gradient-to-br ${ing.color} flex items-center justify-center text-white shadow-inner`}>
                  <ing.icon className="w-11 h-11" />
                </div>
                <div className="text-3xl font-semibold tracking-tight mb-3">{ing.name}</div>
                <p className="text-slate-500">{ing.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-x-16 items-center">
          <div className="md:col-span-5">
            <div className="sticky top-28">
              <div className="uppercase text-xs font-medium tracking-widest text-teal-500 mb-4">WHY GLAZEDERMA</div>
              <h2 className="text-5xl font-semibold tracking-tighter leading-none mb-8">Skincare you can trust with your skin</h2>
              <p className="text-lg text-slate-600">Formulated in our Mumbai lab with the highest quality ingredients sourced globally. Every formula is tested by independent dermatologists.</p>
              
              <div className="mt-12 flex items-center gap-x-4 text-sm">
                <div className="px-5 py-2 border border-slate-300 rounded-3xl">Cruelty Free</div>
                <div className="px-5 py-2 border border-slate-300 rounded-3xl">Vegan</div>
                <div className="px-5 py-2 border border-slate-300 rounded-3xl">Dermatologist Tested</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 mt-12 md:mt-0">
            <div className="space-y-6">
              {[
                { icon: Shield, title: "Clinically Tested", desc: "All products undergo rigorous clinical trials with proven efficacy." },
                { icon: Award, title: "Premium Ingredients", desc: "Sourced from the world's best suppliers. Never compromised." },
                { icon: Leaf, title: "Clean & Conscious", desc: "Free from parabens, sulfates, phthalates and artificial fragrance." },
              ].map((item, index) => (
                <div key={index} className="flex gap-7 bg-white border border-slate-100 rounded-3xl p-8 group">
                  <div className="w-14 h-14 flex-shrink-0 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:rotate-12 transition">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="font-semibold text-2xl tracking-tight mb-3">{item.title}</div>
                    <p className="text-slate-600 text-[15.2px]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-[#f8f6f3] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-5xl font-semibold tracking-tighter">Real results. Real people.</div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-9 rounded-3xl"
              >
                <div className="flex mb-8">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                
                <div className="text-[21px] leading-tight tracking-[-0.3px] mb-8">“{t.text}”</div>
                
                <div className="flex items-center gap-x-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-2xl object-cover" />
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE AFTER */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h3 className="font-semibold text-4xl tracking-tight">Real Transformations</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden border">
            <div className="aspect-video bg-slate-200 relative">
              <img src="https://picsum.photos/id/201/900/500" alt="Before" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-4 py-1 rounded-3xl">BEFORE • 4 weeks ago</div>
            </div>
            <div className="p-8 text-center">
              <div className="font-medium">“My acne has reduced by 80%”</div>
              <div className="text-xs text-slate-500 mt-1">— Meera, 29</div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl overflow-hidden border">
            <div className="aspect-video bg-slate-200 relative">
              <img src="https://picsum.photos/id/29/900/500" alt="After" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs px-4 py-1 rounded-3xl">AFTER • TODAY</div>
            </div>
            <div className="p-8 text-center">
              <div className="font-medium">“My skin feels completely renewed”</div>
              <div className="text-xs text-slate-500 mt-1">— Meera, 29</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-300 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-y-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-x-3 text-white mb-8">
              <div className="w-8 h-8 bg-white rounded-2xl flex items-center justify-center text-slate-950 font-semibold text-xl">G</div>
              <span className="font-semibold text-3xl tracking-tighter text-white">glaze</span>
            </div>
            <div className="text-xs leading-loose">
              MUMBAI, INDIA<br />
              EST 2022
            </div>
          </div>
          
          <div>
            <div className="uppercase text-xs mb-5 text-slate-400">SHOP</div>
            <div className="space-y-3 text-sm">
              {products.slice(0, 4).map(p => <div key={p.id} className="hover:text-white cursor-pointer transition-colors">{p.name}</div>)}
            </div>
          </div>
          
          <div>
            <div className="uppercase text-xs mb-5 text-slate-400">EXPLORE</div>
            <div className="space-y-3 text-sm">
              <div className="hover:text-white cursor-pointer transition-colors">Our Story</div>
              <div className="hover:text-white cursor-pointer transition-colors">Ingredients</div>
              <div className="hover:text-white cursor-pointer transition-colors">Journal</div>
              <div className="hover:text-white cursor-pointer transition-colors">Contact Us</div>
            </div>
          </div>
          
          <div className="col-span-2 md:col-span-2">
            <div className="text-xs uppercase mb-3 tracking-widest">NEWSLETTER</div>
            <div className="text-2xl text-white font-medium tracking-tight max-w-xs">Stay in the know about new launches and skincare science.</div>
            
            <div className="mt-8 flex">
              <input type="text" placeholder="YOUR EMAIL" className="bg-transparent border border-slate-700 focus:border-white px-6 py-4 text-sm flex-1 outline-none placeholder:text-slate-500" />
              <button className="bg-white text-black px-9 text-sm font-medium">JOIN</button>
            </div>
            
            <div className="text-[10px] mt-8 opacity-60">© GLAZEDERMA 2025. ALL RIGHTS RESERVED.</div>
          </div>
        </div>
      </footer>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && !isOrderModalOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4" onClick={() => setSelectedProduct(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              onClick={e => e.stopPropagation()}
              className="bg-white max-w-5xl w-full rounded-3xl overflow-hidden max-h-[92vh] overflow-y-auto"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Left visual */}
                <div className="lg:w-5/12 bg-slate-50 p-12 flex items-center justify-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="max-h-[520px] w-auto rounded-3xl shadow-2xl" 
                  />
                </div>

                {/* Right content */}
                <div className="lg:w-7/12 p-12 lg:p-16">
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="float-right text-slate-400 hover:text-black"
                  >
                    ✕
                  </button>
                  
                  <div className="flex items-center gap-x-2 text-xs text-teal-500 mb-3">
                    <div className="w-px h-3 bg-teal-500"></div>
                    PREMIUM SKINCARE
                  </div>
                  
                  <h1 className="text-4xl font-semibold tracking-tighter leading-none mb-2">{selectedProduct.name}</h1>
                  <div className="flex items-center gap-x-3 mb-7">
                    <div className="text-5xl font-semibold tracking-tighter">₹{selectedProduct.price}</div>
                    <div className="text-sm text-slate-400">incl. taxes</div>
                  </div>

                  <p className="text-slate-600 text-[15.5px] leading-relaxed mb-9">
                    {selectedProduct.longDescription}
                  </p>

                  <div className="border-y py-8 mb-8">
                    <div className="uppercase text-xs tracking-widest mb-5">Key Ingredients</div>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.ingredients.map((ing, i) => (
                        <div key={i} className="bg-slate-100 text-xs px-6 py-3 rounded-3xl">{ing}</div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="uppercase text-xs tracking-widest mb-4">BENEFITS</div>
                    <ul className="space-y-4">
                      {selectedProduct.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-x-4 text-sm">
                          <div className="mt-1.5 w-2 h-2 bg-teal-400 rounded-full flex-shrink-0"></div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-12 flex gap-4">
                    <button 
                      onClick={() => handleBuyNow(selectedProduct)}
                      className="flex-1 py-6 bg-slate-900 text-white text-sm tracking-wider font-medium rounded-3xl hover:bg-teal-700 active:scale-[0.985] transition-all"
                    >
                      ADD TO CART — ₹{selectedProduct.price}
                    </button>
                    
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 py-6 border border-slate-300 hover:bg-slate-50 rounded-3xl text-sm tracking-wider font-medium transition-all"
                    >
                      MAYBE LATER
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ORDER MODAL */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[110] p-5"
            onClick={() => setIsOrderModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-3xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="px-8 pt-8 pb-6 border-b flex justify-between items-center">
                <div>
                  <div className="font-medium text-xl">Complete Your Order</div>
                  <div className="text-sm text-slate-500 mt-1">{currentProduct.name} × {orderForm.quantity}</div>
                </div>
                <button onClick={() => setIsOrderModalOpen(false)} className="text-3xl leading-none text-slate-300 hover:text-slate-500">×</button>
              </div>

              <form onSubmit={handleSubmitOrder} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">FULL NAME</label>
                    <input 
                      type="text" 
                      required
                      value={orderForm.fullName}
                      onChange={(e) => updateForm('fullName', e.target.value)}
                      className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                      placeholder="Aarav Sharma" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">PHONE</label>
                    <input 
                      type="tel" 
                      required
                      value={orderForm.phone}
                      onChange={(e) => updateForm('phone', e.target.value)}
                      className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                      placeholder="+91 98765 43210" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    required
                    value={orderForm.email}
                    onChange={(e) => updateForm('email', e.target.value)}
                    className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                    placeholder="you@email.com" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">DELIVERY ADDRESS</label>
                  <input 
                    type="text" 
                    required
                    value={orderForm.address}
                    onChange={(e) => updateForm('address', e.target.value)}
                    className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                    placeholder="House no, street name" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">CITY</label>
                    <input 
                      type="text" 
                      required
                      value={orderForm.city}
                      onChange={(e) => updateForm('city', e.target.value)}
                      className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                      placeholder="Mumbai" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">STATE</label>
                    <input 
                      type="text" 
                      required
                      value={orderForm.state}
                      onChange={(e) => updateForm('state', e.target.value)}
                      className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                      placeholder="Maharashtra" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">PINCODE</label>
                    <input 
                      type="text" 
                      required
                      value={orderForm.pincode}
                      onChange={(e) => updateForm('pincode', e.target.value)}
                      className="w-full border border-slate-200 focus:border-teal-400 rounded-2xl px-5 py-3.5 outline-none text-sm" 
                      placeholder="400001" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">QUANTITY</label>
                    <div className="flex border border-slate-200 rounded-2xl items-center px-4">
                      <button type="button" onClick={() => updateForm('quantity', Math.max(1, orderForm.quantity - 1))} className="p-2"><Minus className="w-4 h-4" /></button>
                      <div className="flex-1 text-center font-medium text-lg">{orderForm.quantity}</div>
                      <button type="button" onClick={() => updateForm('quantity', orderForm.quantity + 1)} className="p-2"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider mb-2 text-slate-500">ADDITIONAL NOTES (OPTIONAL)</label>
                  <textarea 
                    value={orderForm.notes}
                    onChange={(e) => updateForm('notes', e.target.value)}
                    className="w-full border border-slate-200 focus:border-teal-400 rounded-3xl px-5 py-4 outline-none text-sm h-20 resize-y" 
                    placeholder="Any specific delivery instructions?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={submitting}
                  className="w-full py-6 mt-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-3xl font-medium text-lg active:scale-[0.985] transition-all disabled:opacity-70 flex items-center justify-center gap-x-3"
                >
                  {submitting ? "CONFIRMING ORDER..." : `PLACE ORDER • ₹${currentProduct.price * orderForm.quantity}`}
                </button>

                <div className="text-center text-[10px] text-slate-400 mt-4">Your information is safe with us. We respect your privacy.</div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING MOBILE CTA */}
      <div className="fixed bottom-8 right-8 md:hidden z-50">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setCurrentView('shop')}
          className="bg-teal-600 text-white w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl shadow-teal-500/30"
        >
          <ShoppingCart className="w-7 h-7" />
        </motion.button>
      </div>
    </div>
  );
}
