import { useState, useEffect } from "react";
import "./App.css";

const products = [
  { id: 1, name: "MacBook Air M2", category: "Electronics", price: 82990, rent: 1800, condition: "Like New", icon: "💻", tag: "Popular" },
  { id: 2, name: "Sony WH-1000XM5", category: "Audio", price: 24990, rent: 450, condition: "Excellent", icon: "🎧", tag: "Best Value" },
  { id: 3, name: "Canon EOS Camera", category: "Photography", price: 58990, rent: 1200, condition: "Refurbished", icon: "📷", tag: "Trending" },
  { id: 4, name: "iPad Air", category: "Electronics", price: 54900, rent: 900, condition: "Like New", icon: "📱", tag: "Smart Pick" },
];

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [mode, setMode] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);
  const [cart, setCart] = useState([]);
  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      setApiError("Unable to connect to USEWISE server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (mode === "All" || mode === p.category)
  );
if (loading) {
  return <div className="app">Loading products...</div>;
}

if (apiError) {
  return <div className="app">{apiError}</div>;
}
  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#home">USE<span>WISE.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#how">How it works</a>
          <a href="#impact">Our Impact</a>
        </div>
        <div className="nav-actions">
          <button className="cart-button" onClick={() => alert(`Cart items: ${cart.length}`)}>
            Bag ({cart.length})
          </button>
          <button className="login-button" onClick={() => alert("Login feature coming soon")}>Sign In</button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">♻ THE FUTURE OF SMART COMMERCE</div>
            <h1>Own less.<br /><span>Experience more.</span></h1>
            <p>
              Buy it. Rent it. Borrow it. Resell it.
              A smarter way to shop that saves money
              and gives products a second life.
            </p>
            <div className="hero-buttons">
              <a href="#explore" className="primary-button">Explore marketplace ↗</a>
              <a href="#how" className="secondary-button">Discover how it works</a>
            </div>
            <div className="hero-stats">
              <div><strong>4 Ways</strong><small>To shop smarter</small></div>
              <div><strong>Less Waste</strong><small>More possibilities</small></div>
              <div><strong>AI Powered</strong><small>Smart decisions</small></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-object">♻</div>
            <div className="floating-card card-top">✦ Smart shopping</div>
            <div className="floating-card card-bottom">🌱 Give products a second life</div>
          </div>
        </section>

        <section className="marketplace" id="explore">
          <div className="section-heading">
            <div>
              <div className="eyebrow">CURATED FOR YOU</div>
              <h2>Explore smarter choices.</h2>
              <p>One marketplace. More ways to get what you need.</p>
            </div>
            <div className="search-box">
              <span>⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
              />
            </div>
          </div>

          <div className="category-tabs">
            {["All", "Electronics", "Audio", "Photography"].map((item) => (
              <button
                key={item}
                className={mode === item ? "active" : ""}
                onClick={() => setMode(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="product-tag">{product.tag}</span>
                  <button
                    className="heart"
                    onClick={() => setSaved((old) =>
                      old.includes(product.id)
                        ? old.filter((id) => id !== product.id)
                        : [...old, product.id]
                    )}
                  >
                    {saved.includes(product.id) ? "♥" : "♡"}
                  </button>
                  <span className="product-emoji">{product.icon}</span>
                </div>
                <div className="product-info">
                  <small>{product.category} · {product.condition}</small>
                  <h3>{product.name}</h3>
                  <div className="price-row">
                    <div><strong>₹{product.price.toLocaleString("en-IN")}</strong><small>Buy</small></div>
                    <div><strong>₹{product.rent.toLocaleString("en-IN")}</strong><small>Rent / day</small></div>
                  </div>
                  <button className="product-button" onClick={() => setCart((old) => [...old, product.id])}>
                    Add to bag +
                  </button>
                </div>
              </article>
            ))}
            {filtered.length === 0 && <p>No products found. Try another search.</p>}
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="eyebrow">A NEW WAY TO CONSUME</div>
          <h2>Four ways. One smarter choice.</h2>
          <div className="ways-grid">
            <div><span>🛍️</span><h3>Buy</h3><p>Own products you love.</p></div>
            <div><span>🔄</span><h3>Rent</h3><p>Pay only for the time you need.</p></div>
            <div><span>🤝</span><h3>Borrow</h3><p>Share resources with others.</p></div>
            <div><span>♻️</span><h3>Resell</h3><p>Give your products a new life.</p></div>
          </div>
        </section>

        <section className="impact-section" id="impact">
  <div className="eyebrow">OUR ENVIRONMENTAL IMPACT</div>
  <h2>Small actions. Big impact.</h2>
  <p>Every reused product helps create a more sustainable future.</p>

  <div className="impact-metrics">
    <div className="impact-card">
      <span>🌱</span>
      <h3>Carbon Saved</h3>
      <strong>2,450 kg</strong>
      <p>Estimated CO₂ emissions avoided</p>
    </div>

    <div className="impact-card">
      <span>♻️</span>
      <h3>Waste Reduced</h3>
      <strong>1,280 kg</strong>
      <p>Products given a second life</p>
    </div>

    <div className="impact-card">
      <span>💧</span>
      <h3>Water Saved</h3>
      <strong>18,500 L</strong>
      <p>Estimated water conservation</p>
    </div>

    <div className="impact-card">
      <span>🌍</span>
      <h3>Products Reused</h3>
      <strong>850+</strong>
      <p>Items recirculated in the community</p>
    </div>
  </div>

  <a href="#explore" className="primary-button">Explore Marketplace ↗</a>
</section>
      </main>

      <footer>
        <a className="brand" href="#home">USE<span>WISE.</span></a>
        <p>Smarter shopping. Circular living. A better future.</p>
        <small>© 2026 USEWISE. Built for a smarter tomorrow.</small>
      </footer>
    </div>
  );
}

export default App;