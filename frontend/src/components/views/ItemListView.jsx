import { Link } from 'react-router-dom'
import { useState } from 'react'

const ItemListView = ({ items, onDelete }) => {
  const [hoveredCard, setHoveredCard] = useState(null)

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-40 h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
          <span className="text-7xl opacity-60">📚</span>
        </div>
        <h3 className="text-3xl font-bold text-slate-800 mb-4">No Books Found</h3>
        <p className="text-slate-600 text-lg mb-10 max-w-md mx-auto leading-relaxed">
          {items.length === 0 ? 'Your library is empty. Start building your collection by adding your first book.' : 'No books match your current search criteria. Try adjusting your filters.'}
        </p>
        <Link 
          to="/add-item" 
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-5 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 inline-block text-lg"
        >
          ✨ Add Your First Book
        </Link>
      </div>
    )
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Fiction': 'from-blue-500 to-indigo-500',
      'Non-Fiction': 'from-emerald-500 to-teal-500',
      'Science': 'from-cyan-500 to-blue-500',
      'Technology': 'from-indigo-500 to-purple-500',
      'Biography': 'from-orange-500 to-red-500',
      'History': 'from-amber-500 to-orange-500',
      'Other': 'from-slate-500 to-gray-500'
    }
    return colors[category] || colors['Other']
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Fiction': '📖',
      'Non-Fiction': '📚',
      'Science': '🔬',
      'Technology': '💻',
      'Biography': '👤',
      'History': '🏛️',
      'Other': '📝'
    }
    return icons[category] || icons['Other']
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item, index) => (
        <div 
          key={item._id} 
          className={`group relative bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-6 hover:border-blue-300/60 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 ${
            hoveredCard === item._id ? 'z-10' : ''
          }`}
          onMouseEnter={() => setHoveredCard(item._id)}
          onMouseLeave={() => setHoveredCard(null)}
          style={{
            animationDelay: `${index * 100}ms`
          }}
        >
          {/* Category Badge */}
          <div className={`absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br ${getCategoryColor(item.category)} rounded-2xl flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-300`}>
            <span className="text-white text-sm font-bold">
              {getCategoryIcon(item.category)}
            </span>
          </div>

          {/* Stock Status */}
          <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold ${
            item.inStock 
              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {item.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </div>

          {/* Book Content */}
          <div className="mt-10">
            <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
              {item.title}
            </h3>
            <p className="text-blue-600 mb-4 font-semibold flex items-center">
              <span className="mr-2">👤</span>
              {item.author}
            </p>
            <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
              {item.description}
            </p>
            
            {/* Price and Year */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                ${item.price}
              </span>
              <span className="text-sm text-slate-500 font-medium flex items-center">
                <span className="mr-1">📅</span>
                {new Date(item.publishedDate).getFullYear()}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link 
                to={`/items/${item._id}`}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-center py-3.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 block shadow-lg hover:shadow-xl"
              >
                📖 View Details
              </Link>
              
              <div className="flex space-x-2">
                <Link 
                  to={`/edit-item/${item._id}`}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-800 text-center py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center"
                >
                  <span className="mr-1">✏️</span>
                  Edit
                </Link>
                <button 
                  onClick={() => onDelete(item._id)}
                  className="flex-1 bg-red-100 hover:bg-red-200 border border-red-200 hover:border-red-300 text-red-700 hover:text-red-800 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center"
                >
                  <span className="mr-1">🗑️</span>
                  Delete
                </button>
              </div>
            </div>
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          
          {/* Floating Elements on Hover */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-2 left-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-ping"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 group-hover:animate-ping"></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ItemListView