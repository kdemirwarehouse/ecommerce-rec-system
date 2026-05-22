import { useState } from 'react'
import './App.css'

function App() {
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      category: "technology",
      price: 350,
      rating: 4.6,
      stock: 12,
      description: "Compact wireless mouse for daily computer usage.",
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      category: "technology",
      price: 1200,
      rating: 4.8,
      stock: 5,
      description: "RGB mechanical keyboard for coding and gaming.",
    },
    {
      id: 3,
      name: "Spor Ayakkabı",
      category: "clothing",
      price: 1800,
      rating: 4.4,
      stock: 8,
      description: "Comfortable shoes for walking and running.",
    },
    {
      id: 4,
      name: "Basic Tişört",
      category: "clothing",
      price: 400,
      rating: 4.2,
      stock: 20,
      description: "Simple cotton t-shirt for everyday use.",
    },
    {
      id: 5,
      name: "Calisma masasi lambasi",
      category: "home",
      price: 650,
      rating: 4.5,
      stock: 0,
      description: "LED desk lamp for studying and working.",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const isBudgetOk = 
      budget === "" || product.price <= Number(budget);

    const isCategoryOk =
      category === "all" || product.category === category;

    return isBudgetOk && isCategoryOk && matchesSearch;
  });


  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-low-high") {
      return a.price - b.price;
    }

    if (sortOption === "price-high-low") {
      return b.price - a.price;
    }

    if (sortOption === "rating-high-low") {
      return b.rating - a.rating;
    }

    return 0;
  });

  const cartItemCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const cartTotalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  
  function clearFilters() {
    setSearchText("");
    setBudget("");
    setCategory("all");
    setSortOption("default");
  }

  function addToCart(product) {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      const updatedCart = cart.map((item) => 
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      
      setCart(updatedCart);
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <h1>Smart Product Finder</h1>
        <p>Find products by search, category, budget and sorting options.</p>
      </header>

      <div className="debug-box">
        <p>Search text: {searchText}</p>
        <p>Budget: {budget}</p>
        <p>Category: {category}</p>
        <p>Sort option: {sortOption}</p>
      </div>

      <section className="filters">
        <input
          type="text"
          placeholder="Search product..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <input
          type="number"
          placeholder="Max budget"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">All categories</option>
          <option value="technology">Technology</option>
          <option value="clothing">Clothing</option>
          <option value="home">Home</option>
        </select>

        <select
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value)}
        >
          <option value="default">Default sorting</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating-high-low">Highest rating</option>
        </select>

        <button className="clear-button" onClick={clearFilters}>
          Clear filters
        </button>
      </section>

      <div className="result-info">
        <strong>{sortedProducts.length}</strong> products found
      </div>

      <section className="cart-summary">
        <h2>Cart Summary</h2>


        <p>
          Total items: <strong>{cartItemCount}</strong>
        </p>


        <p>
          Total price: <strong>{cartTotalPrice} TL</strong>
        </p>
      </section>
      <section className="product-list">
        {sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-top">
                <span className="category-badge">{product.category}</span>
                <span className="rating">⭐ {product.rating}</span>
              </div>

              <h2>{product.name}</h2>
              <p>{product.description}</p>

              <div className="product-bottom">
                <strong>{product.price} TL</strong>

                {product.stock > 0 ? (
                  <span className="stock">In stock: {product.stock}</span>
                ) : (
                  <span className="out-of-stock">Out of stock</span>
                )}
              </div>

              <button
                disabled={product.stock === 0}
                onClick={() => addToCart(product)}
                >
                {product.stock > 0 ? "Add to cart" : "Unavailable"}
              </button>
            </article>
          ))
        ) : (
          <p className="empty-message">
            No products match your current filters.
          </p>
        )}
      </section>
    </div>
  );
}

export default App;