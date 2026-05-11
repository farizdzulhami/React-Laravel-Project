import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/products')
        setProducts(response.data)
        setLoading(false)
      } catch (err) {
        console.error('Error fetching products:', err)
        setError('Failed to fetch products. Make sure Laravel backend is running.')
        setLoading(false)
        
        // Fallback for demo if API is not yet ready
        setProducts([
          {
            id: 1,
            name: "Luxe Timepiece",
            description: "A masterpiece of engineering and style, featuring Swiss movement and sapphire glass.",
            price: "$2,499",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"
          },
          {
            id: 2,
            name: "Nebula Headphones",
            description: "Immerse yourself in pure sound with active noise cancellation and 40-hour battery life.",
            price: "$349",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
          },
          {
            id: 3,
            name: "Quantum Drone",
            description: "Capture stunning 8K footage with 45 minutes of flight time and advanced obstacle avoidance.",
            price: "$1,899",
            image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=800"
          }
        ])
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">Lumina Store</div>
        <div className="nav-links">
          <button className="btn">Dashboard</button>
        </div>
      </nav>

      <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Future of Commerce</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Discover our curated collection of premium gadgets and luxury lifestyle items.
        </p>
      </header>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          {error && <p style={{ color: 'var(--accent)', textAlign: 'center', marginBottom: '2rem' }}>{error}</p>}
          <div className="grid">
            {products.map(product => (
              <div key={product.id} className="card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="price">{product.price}</span>
                  <button className="btn">Buy Now</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <footer style={{ marginTop: '5rem', textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)' }}>
        &copy; 2026 Lumina Store. Built with React & Laravel.
      </footer>
    </div>
  )
}

export default App
