import { useState, useRef } from 'react'
import { useAuth } from '../../hooks/useAuth'
import './LocalModeDashboard.css'
import tshirtImg from '../../assets/tshirt.jpg'

export function StoreDashboard() {
  const { user } = useAuth()
  const [cart, setCart] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'clothing',
    price: '',
    image: null,
    description: '',
    lore: ''
  })
  const fileInputRef = useRef(null)

  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Travel T-Shirt',
      category: 'clothing',
      price: 25,
      image: tshirtImg,
      description: 'Comfortable cotton t-shirt perfect for travel',
      lore: 'This t-shirt was designed by local artisans in the mountains of Patagonia. Each stitch tells a story of the rugged terrain and the spirit of adventure that defines travel.'
    },
    {
      id: 2,
      name: 'Souvenir Mug',
      category: 'souvenirs',
      price: 15,
      image: '☕',
      description: 'Keep your coffee warm while remembering your travels',
      lore: 'Handcrafted in a small village in Japan, this mug carries the tradition of centuries-old pottery. The glaze was developed using minerals found only in that region.'
    },
    {
      id: 3,
      name: 'Travel Backpack',
      category: 'accessories',
      price: 80,
      image: '🎒',
      description: 'Durable backpack for all your adventures',
      lore: 'Inspired by the backpacks carried by explorers crossing the Sahara Desert, this design has been refined over generations to carry both physical and emotional burdens.'
    },
    {
      id: 4,
      name: 'Postcard Set',
      category: 'souvenirs',
      price: 10,
      image: '📬',
      description: 'Send memories home with beautiful postcards',
      lore: 'These postcards feature illustrations from a 19th-century travel journal discovered in an old Parisian attic. Each image captures the essence of places that time forgot.'
    },
    {
      id: 5,
      name: 'Travel Hat',
      category: 'clothing',
      price: 30,
      image: '🧢',
      description: 'Protect yourself from the sun on your journeys',
      lore: 'Modeled after the hats worn by Victorian explorers in Africa, this hat has shielded adventurers from the harsh sun while they mapped uncharted territories.'
    },
    {
      id: 6,
      name: 'Keychain Collection',
      category: 'souvenirs',
      price: 12,
      image: '🔑',
      description: 'Collect keychains from places you visit',
      lore: 'Each keychain in this collection represents a different cultural symbol from around the world. The silver one comes from a hidden monastery in the Himalayas.'
    }
  ])

  const categories = ['all', 'clothing', 'souvenirs', 'accessories']

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory)

  const addToCart = (product) => {
    setCart(prev => [...prev, product])
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  const handlePurchase = () => {
    if (cart.length === 0) return
    alert(`Thank you for your purchase! Total: ₹${totalPrice}`)
    setCart([])
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setNewItem(prev => ({ ...prev, image: e.target.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price || !newItem.image) {
      alert('Please fill in all required fields and upload an image')
      return
    }

    const item = {
      id: Date.now(),
      name: newItem.name,
      category: newItem.category,
      price: parseFloat(newItem.price),
      image: newItem.image,
      description: newItem.description,
      lore: newItem.lore
    }

    setProducts(prev => [...prev, item])
    setNewItem({
      name: '',
      category: 'clothing',
      price: '',
      image: null,
      description: '',
      lore: ''
    })
    setShowAddForm(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="local-mode-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Travel Store</h1>
          <p>Find unique souvenirs and travel essentials</p>
        </div>
        <button
          className="btn-create-story"
          onClick={() => setShowAddForm(true)}
          disabled={showAddForm}
        >
          + Add New Item
        </button>
      </div>

      {showAddForm && (
        <div className="form-container">
          <div className="form-header">
            <h3>Add New Store Item</h3>
            <button className="btn-close" onClick={() => setShowAddForm(false)}>×</button>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Item name"
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem(prev => ({ ...prev, category: e.target.value }))}
              >
                <option value="clothing">Clothing</option>
                <option value="souvenirs">Souvenirs</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input
                type="number"
                value={newItem.price}
                onChange={(e) => setNewItem(prev => ({ ...prev, price: e.target.value }))}
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div className="form-group">
              <label>Image *</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />
              {newItem.image && (
                <div className="image-preview">
                  <img src={newItem.image} alt="Preview" />
                </div>
              )}
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Brief description of the item"
                rows={3}
              />
            </div>
            <div className="form-group full-width">
              <label>Story/Lore</label>
              <textarea
                value={newItem.lore}
                onChange={(e) => setNewItem(prev => ({ ...prev, lore: e.target.value }))}
                placeholder="Tell the story behind this item - its origin, significance, or history"
                rows={4}
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleAddItem}>Add Item</button>
          </div>
        </div>
      )}

      <div className="store-content">
        <div className="store-sidebar">
          <h3>Categories</h3>
          <div className="category-list">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Shopping Cart</h3>
            <p>{cart.length} items</p>
            <p>Total: ₹{totalPrice}</p>
            <button
              className="btn-primary"
              onClick={handlePurchase}
              disabled={cart.length === 0}
            >
              Purchase
            </button>
          </div>
        </div>

        <div className="store-main">
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {product.image && (product.image.startsWith('data:') || product.image.includes('/') || product.image.includes('.')) ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <span className="emoji-image">{product.image}</span>
                  )}
                </div>
                <h4>{product.name}</h4>
                <p className="product-description">{product.description}</p>
                {product.lore && (
                  <div className="product-lore">
                    <details>
                      <summary>📖 Story</summary>
                      <p>{product.lore}</p>
                    </details>
                  </div>
                )}
                <p className="product-price">₹{product.price}</p>
                <button
                  className="btn-add-cart"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}