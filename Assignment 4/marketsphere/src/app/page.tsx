
"use client";

import { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  Package,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  ArrowRight,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  oldPrice: number;
  rating: number;
  emoji: string;
  color: string;
  tag: string;
};

const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    stock: 25,
    oldPrice: 3999,
    rating: 4.8,
    emoji: "🎧",
    color: "bg-purple-100",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    category: "Electronics",
    price: 3299,
    stock: 15,
    oldPrice: 4999,
    rating: 4.6,
    emoji: "⌚",
    color: "bg-blue-100",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Fashion",
    price: 1899,
    stock: 30,
    oldPrice: 2999,
    rating: 4.7,
    emoji: "👟",
    color: "bg-orange-100",
    tag: "Trending",
  },
  {
    id: 4,
    name: "Travel Backpack",
    category: "Accessories",
    price: 1499,
    stock: 20,
    oldPrice: 2199,
    rating: 4.5,
    emoji: "🎒",
    color: "bg-green-100",
    tag: "New",
  },
  {
    id: 5,
    name: "Modern Desk Lamp",
    category: "Home",
    price: 999,
    stock: 18,
    oldPrice: 1499,
    rating: 4.4,
    emoji: "💡",
    color: "bg-yellow-100",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Premium Coffee Maker",
    category: "Home",
    price: 2799,
    stock: 12,
    oldPrice: 3999,
    rating: 4.9,
    emoji: "☕",
    color: "bg-rose-100",
    tag: "Top Rated",
  },
  {
    id: 7,
    name: "Digital Camera",
    category: "Electronics",
    price: 8999,
    stock: 8,
    oldPrice: 11999,
    rating: 4.8,
    emoji: "📷",
    color: "bg-cyan-100",
    tag: "Featured",
  },
  {
    id: 8,
    name: "Leather Handbag",
    category: "Fashion",
    price: 2199,
    stock: 14,
    oldPrice: 3499,
    rating: 4.6,
    emoji: "👜",
    color: "bg-pink-100",
    tag: "Trending",
  },
];

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Home",
  "Accessories",
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch products from Express backend
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }

        const result = await response.json();

        const formattedProducts: Product[] = result.data.map(
          (product: {
            id: number;
            name: string;
            category: string;
            price: number;
            stock: number;
          }, index: number) => ({
            ...product,
            oldPrice: Math.round(product.price * 1.4),
            rating: 4.5,
            emoji: ["🎧", "⌚", "👟", "🎒"][index % 4],
            color: [
              "bg-purple-100",
              "bg-blue-100",
              "bg-orange-100",
              "bg-green-100",
            ][index % 4],
            tag: "Featured",
          })
        );

        setProducts(formattedProducts);
        setApiError("");
      } catch {
        setApiError(
          "Backend unavailable. Showing sample products instead."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selected === "All" || product.category === selected;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Add product to cart
  function addToCart(id: number) {
    const product = products.find((item) => item.id === id);

    if (!product || product.stock <= 0) {
      setMessage("This product is currently out of stock.");
      return;
    }

    setCart((current) => [...current, id]);
    setMessage("Product added to your cart!");
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Announcement */}
      <div className="bg-indigo-950 px-4 py-2 text-center text-sm text-white">
        Free shipping on orders above ₹999 | Discover great deals today!
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">

          <a
            href="/"
            className="text-2xl font-extrabold tracking-tight text-indigo-700"
          >
            Market<span className="text-gray-900">Sphere.</span>
          </a>

          <div className="hidden flex-1 items-center rounded-xl border bg-gray-50 px-4 py-3 md:flex md:max-w-xl">
            <Search size={19} className="text-gray-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="ml-3 w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-5">

            <button className="hidden items-center gap-2 text-sm font-medium md:flex">
              <User size={21} />
              Account
            </button>

            <button className="relative" aria-label="Shopping cart">
              <ShoppingCart size={24} />

              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
                {cart.length}
              </span>
            </button>

            <button className="md:hidden" aria-label="Menu">
              <Menu />
            </button>

          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-5 pt-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-indigo-800 to-violet-700 px-8 py-14 text-white md:px-16 md:py-20">

          <div className="max-w-2xl">

            <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
              ✨ Your one-stop shopping destination
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
              Everything you love, all in one place.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-indigo-100">
              Explore amazing products from trusted sellers.
              Shop smarter, discover more and enjoy great deals.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-900 hover:bg-indigo-50"
            >
              Explore Products
              <ArrowRight size={18} />
            </button>

          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-8 md:grid-cols-4">

        {[
          {
            icon: Truck,
            title: "Fast Delivery",
            detail: "Quick and reliable shipping",
          },
          {
            icon: ShieldCheck,
            title: "Secure Shopping",
            detail: "Protected transactions",
          },
          {
            icon: Package,
            title: "Quality Products",
            detail: "Trusted marketplace sellers",
          },
          {
            icon: Headphones,
            title: "Customer Support",
            detail: "We're here to help",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-2xl border bg-white p-4"
          >
            <item.icon
              className="shrink-0 text-indigo-600"
              size={25}
            />

            <div>
              <p className="text-sm font-bold">{item.title}</p>
              <p className="mt-1 text-xs text-gray-500">
                {item.detail}
              </p>
            </div>
          </div>
        ))}

      </section>

      {/* Products */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-5 py-8"
      >

        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Discover your favorites
            </p>

            <h2 className="mt-2 text-3xl font-extrabold">
              Featured Products
            </h2>
          </div>

          <span className="text-sm text-gray-500">
            {filteredProducts.length} products available
          </span>

        </div>

        {/* Search for mobile */}
        <div className="mb-5 flex items-center rounded-xl border bg-white px-4 py-3 md:hidden">
          <Search size={19} className="text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="ml-3 w-full text-sm outline-none"
          />
        </div>

        {/* Categories */}
        <div className="mb-7 flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelected(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selected === category
                  ? "bg-indigo-700 text-white"
                  : "border bg-white text-gray-600 hover:border-indigo-500"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Loading */}
        {loading && (
          <p className="mb-4 text-gray-500">
            Loading products from MarketSphere API...
          </p>
        )}

        {/* API error */}
        {apiError && (
          <p className="mb-4 rounded-lg bg-yellow-100 p-3 text-sm text-yellow-800">
            {apiError}
          </p>
        )}

        {/* Cart message */}
        {message && (
          <div className="mb-4 flex items-center justify-between rounded-lg bg-green-100 p-3 text-sm font-medium text-green-800">
            {message}

            <button
              onClick={() => setMessage("")}
              className="font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div
                className={`relative flex h-52 items-center justify-center ${product.color}`}
              >
                <span className="text-7xl transition group-hover:scale-110">
                  {product.emoji}
                </span>

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-700">
                  {product.tag}
                </span>

                <button
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-500 hover:text-red-500"
                  aria-label="Add to wishlist"
                >
                  <Heart size={18} />
                </button>
              </div>

              <div className="p-4">

                <p className="text-xs font-medium text-gray-400">
                  {product.category}
                </p>

                <h3 className="mt-1 font-bold">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center gap-1 text-sm text-amber-500">
                  <Star size={15} fill="currentColor" />
                  {product.rating}
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <span className="text-lg font-extrabold">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </span>

                </div>

                <p className="mt-1 text-xs text-gray-500">
                  Stock available: {product.stock}
                </p>

                <button
                  onClick={() => addToCart(product.id)}
                  disabled={product.stock <= 0}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-700 py-3 text-sm font-bold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  <ShoppingCart size={17} />
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>

              </div>
            </article>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="rounded-xl bg-white p-10 text-center text-gray-500">
            No products found. Try another search.
          </p>
        )}

      </section>

      {/* Seller Section */}
      <section className="mx-auto max-w-7xl px-5 pb-12">

        <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-indigo-50 p-8 md:flex-row md:px-12">

          <div>
            <h2 className="text-2xl font-extrabold">
              Ready to start selling?
            </h2>

            <p className="mt-2 text-gray-600">
              Join our marketplace and grow your business.
            </p>
          </div>

          <button className="rounded-xl bg-indigo-700 px-6 py-3 font-bold text-white hover:bg-indigo-800">
            Become a Seller
            <ArrowRight className="ml-2 inline" size={17} />
          </button>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-5 py-8 text-center text-sm text-gray-400">

        <p className="text-xl font-bold text-white">
          MarketSphere.
        </p>

        <p className="mt-2">
          Your marketplace. Your possibilities.
        </p>

        <p className="mt-4">
          © 2026 MarketSphere. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
