import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ItemListView from '../components/views/ItemListView'

const ViewItemsPage = () => {
  const [items, setItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('title')
  const [dataSource, setDataSource] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchItems()
  }, [])

  useEffect(() => {
    filterAndSortItems()
  }, [items, searchTerm, selectedCategory, sortBy])

  const fetchItems = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/items')
      setItems(response.data.data)
      setDataSource(response.data.source || 'unknown')
      setError('')
    } catch (err) {
      setError('Failed to fetch items')
      console.error('Error fetching items:', err)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortItems = () => {
    let filtered = items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'author':
          return a.author.localeCompare(b.author)
        case 'price':
          return a.price - b.price
        case 'publishedDate':
          return new Date(b.publishedDate) - new Date(a.publishedDate)
        case 'createdAt':
          return new Date(b.createdAt) - new Date(a.createdAt)
        default:
          return 0
      }
    })

    setFilteredItems(filtered)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`/api/items/${id}`)
        setItems(items.filter(item => item._id !== id))
      } catch (err) {
        setError('Failed to delete item')
        console.error('Error deleting item:', err)
      }
    }
  }

  const categories = ['All', 'Fiction', 'Non-Fiction', 'Science', 'Technology', 'Biography', 'History', 'Other']

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg animate-pulse">
          <span className="text-6xl opacity-60">📚</span>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Loading Your Library</h3>
        <p className="text-slate-600 text-lg">Please wait while we fetch your books...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
          <span className="text-6xl opacity-60">⚠️</span>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Oops! Something went wrong</h3>
        <p className="text-slate-600 text-lg mb-8">{error}</p>
        <button 
          onClick={fetchItems}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
        >
          🔄 Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl mb-8 shadow-2xl shadow-blue-500/25">
          <span className="text-4xl">📚</span>
        </div>
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
          Your Library
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto mb-4">
          Discover and manage your book collection with ease. Use the search and filters below to find exactly what you're looking for.
        </p>
        
        {/* Data Source Indicator */}
        {dataSource && (
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-full border border-slate-200">
            <div className={`w-2 h-2 rounded-full ${dataSource === 'mongodb' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
            <span className="text-sm text-slate-600 font-medium">
              Data Source: {dataSource === 'mongodb' ? 'MongoDB Atlas' : 'Local JSON File'}
            </span>
          </div>
        )}
      </div>

      {/* Search and Filters */}
      <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-8 mb-12 shadow-xl">
        <div className="grid gap-6 md:grid-cols-4">
          {/* Search */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              🔍 Search Books
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by title, author, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 transition-all duration-300 text-lg focus:bg-white"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                <span className="text-slate-400 text-xl">🔍</span>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              🏷️ Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 appearance-none cursor-pointer transition-all duration-300 text-lg focus:bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              📊 Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 appearance-none cursor-pointer transition-all duration-300 text-lg focus:bg-white"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="price">Price</option>
              <option value="publishedDate">Published Date</option>
              <option value="createdAt">Date Added</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-6 pt-6 border-t border-slate-200/60">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {filteredItems.length}
              </span>
              <span className="text-slate-600 font-medium">
                {filteredItems.length === 1 ? 'book' : 'books'} found
              </span>
            </div>
            
            {searchTerm || selectedCategory !== 'All' ? (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                }}
                className="bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-800 px-6 py-3 rounded-xl font-medium transition-all duration-300"
              >
                🗑️ Clear Filters
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Books Grid */}
      <ItemListView items={filteredItems} onDelete={handleDelete} />
    </div>
  )
}

export default ViewItemsPage