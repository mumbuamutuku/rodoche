import  { useState } from 'react';
import { ShoppingCart, X, Heart, Star, ZoomIn } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  description: string;
}

interface CartItem extends Omit<Product, 'colors' | 'sizes' | 'rating' | 'reviews'> {
  selectedColor: string;
  selectedSize: string;
  cartId: string;
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "WATERPROOF  QUALITY CHILDREN SCHOOL BAG",
    category: "bags",
    price: 2499.00,
    image: "https://res.cloudinary.com/dpiml9vli/image/upload/v1766071311/1_wwmfvj.jpg?w=400&h=400",
    rating: 4.8,
    reviews: 124,
    colors: ["Blue Red", "Blue Green", "BLue", "Pink Blue"],
    sizes: ["Medium"],
    description: "Durable backpack; Material Oxford; Size: 40×32×16cm (big) "
  },
  {
    id: 2,
    name: "WATERPROOF  QUALITY CHILDREN SCHOOL BAG",
    category: "bags",
    price: 2499.00,
    image: "https://res.cloudinary.com/dpiml9vli/image/upload/v1766071309/2_xarbwr.jpg",
    rating: 4.9,
    reviews: 203,
    colors: ["green"],
    sizes: ["medium"],
    description: "Durable backpack; Material Oxford; Size: 40×32×16cm (big)"
  },
  {
    "id": 8,
    "name": "YJ Waterproof Children School Bag",
    "category": "bags",
    "price": 2500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079882/5_bp1d4c.jpg",
    "rating": 4.6,
    "reviews": 98,
    "colors": ["Red", "Pink", "Blue"],
    "sizes": ["31×20×16cm", "42×20×18cm"],
    "description": "High quality waterproof Oxford school backpack for kids. Lightweight and durable."
  },
  {
    "id": 9,
    "name": "ZHIZUN Waterproof Children School Bag",
    "category": "bags",
    "price": 2500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079874/4_dazjyo.jpg",
    "rating": 4.5,
    "reviews": 76,
    "colors": ["Blue", "Pink", "Purple"],
    "sizes": [],
    "description": "Premium waterproof Oxford school backpack suitable for daily school use."
  },
  {
    "id": 10,
    "name": "Girls High Quality Leather School Shoes",
    "category": "shoes",
    "price": 2500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079881/6_ws3psb.jpg",
    "rating": 4.8,
    "reviews": 154,
    "colors": ["Black"],
    "sizes": ["26","27","28","29","30","31","32","34","35","36","37","38","39"],
    "description": "High quality leather school shoes for girls with durable rubber sole."
  },
  {
    "id": 11,
    "name": "Cartoon Themed Kids Trolley Bag",
    "category": "bags",
    "price": 4200,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079881/7_xct1ej.jpg",
    "rating": 4.9,
    "reviews": 203,
    "colors": ["Spiderman", "Sofia", "Transformer", "Family Forever", "Frozen", "Hello Kitty"],
    "sizes": ["18 inch"],
    "description": "Kids cartoon trolley suitcase with 360° mute wheels and comfortable handle."
  },
  {
    "id": 12,
    "name": "Bento Lunch Box with 2 Compartments and Cutlery Set",
    "category": "lunch-box",
    "price": 1500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079876/8_jvkjhu.jpg",
    "rating": 4.6,
    "reviews": 119,
    "colors": ["Brown"],
    "sizes": ["1100ML"],
    "description": "Large bento lunch box with soup container, chopsticks, double-sided spoon, knife, cup, and carry bag."
  },
  {
    "id": 13,
    "name": "Boys High Quality Leather School Shoes",
    "category": "shoes",
    "price": 2500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079878/9_cu5lmj.jpg",
    "rating": 4.7,
    "reviews": 168,
    "colors": ["Black"],
    "sizes": ["25","26","27","28","29","30","31","32","33","34","35","36","37","38","39"],
    "description": "Durable leather school shoes for boys with rubber sole. Odourless, safe, and eco-friendly."
  },
  {
    "id": 14,
    "name": "Large Waterproof Oxford Laptop Backpack",
    "category": "bags",
    "price": 2500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079881/10_yl1mlk.jpg",
    "rating": 4.6,
    "reviews": 141,
    "colors": ["Black", "Grey", "Blue"],
    "sizes": [],
    "description": "High quality large Oxford backpack suitable for school and laptops. Waterproof and comfortable."
  },
  {
    "id": 15,
    "name": "Cartoon School Bag with Key Holder",
    "category": "bags",
    "price": 2000,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079874/11_otch7a.jpg",
    "rating": 4.5,
    "reviews": 87,
    "colors": ["Mixed"],
    "sizes": ["31×13×25cm", "36×13×26cm"],
    "description": "Cute cartoon school bags for boys and girls with key holder. Lightweight and durable."
  },
  {
    "id": 16,
    "name": "304 Stainless Steel Kids Bento Lunch Box with Free Spoon",
    "category": "lunch-box",
    "price": 1300,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766079884/3_mjpnhp.jpg",
    "rating": 4.7,
    "reviews": 145,
    "colors": ["Silver"],
    "sizes": [],
    "description": "High-quality 304 stainless steel kids bento lunch box with a free spoon. Safe, durable, waterproof, and reusable for daily school use."
  },
  {
    "id": 17,
    "name": "Customized Cartoon Character Insulated Stainless Steel Tumbler",
    "category": "tumbler",
    "price": 1500,
    "image": "https://res.cloudinary.com/dpiml9vli/image/upload/v1766081375/12_lsn9gb.jpg",
    "rating": 4.8,
    "reviews": 212,
    "colors": ["Yellow", "White", "Pink", "Blue"],
    "sizes": [],
    "description": "Insulated stainless steel tumbler with cartoon characters and portable handle. Maintains temperature for 6–12 hours. Includes lid, handgrip, and straw. Ideal for school, camping, gym, travel, and outdoor activities. Supports custom logos, patterns, and packaging."
  }
];

export default function RodocheStore() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [filter, setFilter] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [imageZoom, setImageZoom] = useState<string | null>(null);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const addToCart = (product: Product, selectedColor: string, selectedSize: string) => {
    const { colors, sizes, rating, reviews, ...productWithoutExtras } = product;
    const cartItem: CartItem = {
      ...productWithoutExtras,
      selectedColor,
      selectedSize,
      cartId: `${product.id}-${selectedColor}-${selectedSize}`,
      quantity: 1
    };

    const existing = cart.find(item => item.cartId === cartItem.cartId);
    if (existing) {
      setCart(cart.map(item =>
        item.cartId === cartItem.cartId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, cartItem]);
    }
    setSelectedProduct(null);
  };

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, newQty: number) => {
    if (newQty === 0) {
      removeFromCart(cartId);
    } else {
      setCart(cart.map(item =>
        item.cartId === cartId ? { ...item, quantity: newQty } : item
      ));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    const orderDetails = cart.map(item => 
      `${item.name}%0A- Color: ${item.selectedColor}%0A- Size: ${item.selectedSize}%0A- Qty: ${item.quantity}%0A- Price: KES ${(item.price * item.quantity).toFixed(2)}`
    ).join('%0A%0A');
    
    const message = `Hi Rodoche! I'd like to order:%0A%0A${orderDetails}%0A%0A*Total: KES ${cartTotal.toFixed(2)}*`;
    const whatsappUrl = `https://wa.me/254733929096?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <ShoppingCart className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Rodoche
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => setFilter('all')} className={`${filter === 'all' ? 'text-blue-600 font-semibold' : 'text-gray-600'} hover:text-blue-600`}>
                All Products
              </button>
              <button onClick={() => setFilter('bags')} className={`${filter === 'bags' ? 'text-blue-600 font-semibold' : 'text-gray-600'} hover:text-blue-600`}>
                Bags
              </button>
              <button onClick={() => setFilter('shoes')} className={`${filter === 'shoes' ? 'text-blue-600 font-semibold' : 'text-gray-600'} hover:text-blue-600`}>
                Shoes
              </button>
              <button onClick={() => setFilter('lunch-box')} className={`${filter === 'lunch-box' ? 'text-blue-600 font-semibold' : 'text-gray-600'} hover:text-blue-600`}>
                Lunch Box
              </button>
            </nav>

            <button 
              onClick={() => setCartOpen(true)}
              className="relative bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 flex items-center space-x-2"
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline">Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready for the New Season? 🎒</h2>
          <p className="text-xl mb-8">Get school essentials with FREE shipping on orders over KES 5000!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur px-6 py-3 rounded-full">
              ✓ Pay on Delivery
            </div>
            <div className="bg-white/20 backdrop-blur px-6 py-3 rounded-full">
              ✓ Fast Delivery
            </div>
            <div className="bg-white/20 backdrop-blur px-6 py-3 rounded-full">
              ✓ Quality Guaranteed
            </div>
            <div className="bg-white/20 backdrop-blur px-6 py-3 rounded-full">
              ✓ Call us on +254 733 929 096
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800">
            {filter === 'all' ? 'All Products' : filter === 'bags' ? 'School Bags' : 'School Shoes'}
          </h3>
          <div className="md:hidden">
            <select 
              onChange={(e) => setFilter(e.target.value)}
              className="border rounded-lg px-4 py-2"
              value={filter}
            >
              <option value="all">All Products</option>
              <option value="bags">Bags</option>
              <option value="shoes">Shoes</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
              <div className="relative overflow-hidden group">
                <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                 <div 
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center cursor-pointer"
                  onClick={() => setImageZoom(product.image)}
                >
                <div className="bg-white/80 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform">
                    <ZoomIn size={24} className="text-gray-700" />
                  </div>
                </div>
              </div>
                <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg">
                  <Heart size={20} className="text-gray-400 hover:text-red-500 cursor-pointer" />
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center space-x-1 mb-2">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>
                
                <h4 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Available Colors:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.colors.map(color => (
                      <span key={color} className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">KES {product.price}</span>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all font-semibold"
                  >
                    Select Options
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

     {/* Image Zoom Modal */}
      {imageZoom && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setImageZoom(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setImageZoom(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10"
            >
              <X size={32} />
            </button>
            <img 
              src={imageZoom} 
              alt="Zoomed product"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Product Selection Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProduct(null)}>
          <div 
            className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold">{selectedProduct.name}</h3>
              <button onClick={() => setSelectedProduct(null)}>
                <X size={24} />
              </button>
            </div>

           <div className="relative">
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.name}
              className="w-full h-80 object-cover rounded-lg mb-4"
            />
            <button 
              onClick={() => setImageZoom(selectedProduct.image)}
              className="absolute top-2 right-2 bg-white/80 rounded-full p-2 hover:bg-white transition-colors"
            >
              <ZoomIn size={20} className="text-gray-700" />
            </button>
          </div>

            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
            <p className="text-3xl font-bold text-blue-600 mb-6">KES {selectedProduct.price}</p>

            <ProductOptionsForm 
              product={selectedProduct}
              onAddToCart={addToCart}
            />
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end" onClick={() => setCartOpen(false)}>
          <div 
            className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">Your Cart</h3>
                <button onClick={() => setCartOpen(false)}>
                  <X size={24} />
                </button>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="p-12 text-center">
                <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="p-6 space-y-4">
                  {cart.map(item => (
                    <div key={item.cartId} className="flex space-x-4 border-b pb-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setImageZoom(item.image)}/>
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-600">Color: {item.selectedColor}</p>
                        <p className="text-sm text-gray-600">Size: {item.selectedSize}</p>
                        <p className="text-blue-600 font-bold">KES {item.price}</p>
                        <div className="flex items-center space-x-3 mt-2">
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className="bg-gray-200 px-3 py-1 rounded"
                          >
                            -
                          </button>
                          <span className="font-semibold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="bg-gray-200 px-3 py-1 rounded"
                          >
                            +
                          </button>
                          <button 
                            onClick={() => removeFromCart(item.cartId)}
                            className="text-red-500 ml-auto text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t sticky bottom-0 bg-white">
                  <div className="flex justify-between text-xl font-bold mb-4">
                    <span>Total:</span>
                    <span className="text-blue-600">KES {cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-full text-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    Complete Order on WhatsApp
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProductOptionsForm({ product, onAddToCart }: { product: Product; onAddToCart: (product: Product, selectedColor: string, selectedSize: string) => void }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, selectedSize);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-3">
          Select Color *
        </label>
        <div className="grid grid-cols-2 gap-2">
          {product.colors.map((color: string) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`p-3 border-2 rounded-lg font-semibold transition-all ${
                selectedColor === color
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-3">
          Select Size *
        </label>
        <div className="grid grid-cols-3 gap-2">
          {product.sizes.map((size: string) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`p-3 border-2 rounded-lg font-semibold transition-all ${
                selectedSize === size
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-full text-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all"
      >
        Add to Cart
      </button>
    </div>
  );
}
