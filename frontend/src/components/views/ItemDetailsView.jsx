import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const ItemDetailsView = ({ item, onDelete }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  if (!item) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg animate-pulse">
          <span className="text-6xl opacity-60">⏳</span>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Loading Book Details</h3>
        <p className="text-slate-600 text-lg">Please wait while we fetch the book information...</p>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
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
    <div className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-8 border-b border-slate-200/60 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220%200%2060%2060%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%230EA5E9%22 fill-opacity=%220.03%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-20 h-20 bg-gradient-to-br ${getCategoryColor(item.category)} rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300`}>
                    <span className="text-white text-3xl font-bold">
                      {getCategoryIcon(item.category)}
                    </span>
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-2 leading-tight">
                      {item.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-600 font-semibold flex items-center">
                      <span className="mr-2">👤</span>
                      by {item.author}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
                  ${item.price}
                </div>
                <span className={`px-6 py-3 rounded-full text-sm font-semibold ${
                  item.inStock 
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                    : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  {item.inStock ? '✅ In Stock' : '❌ Out of Stock'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8">
          {/* Book Details Grid */}
          <div className="grid gap-8 md:grid-cols-2 mb-12">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 hover:border-blue-300/60 transition-all duration-300 hover:shadow-lg group">
              <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center">
                <span className="mr-3 text-2xl">🏷️</span>
                Category
              </h3>
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryColor(item.category)} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <span className="text-white text-lg font-bold">
                    {getCategoryIcon(item.category)}
                  </span>
                </div>
                <p className="text-slate-800 font-semibold text-lg">{item.category}</p>
              </div>
            </div>
            
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 hover:border-blue-300/60 transition-all duration-300 hover:shadow-lg group">
              <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center">
                <span className="mr-3 text-2xl">📅</span>
                Published Date
              </h3>
              <p className="text-slate-800 font-semibold text-lg">{formatDate(item.publishedDate)}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-700 mb-6 flex items-center">
              <span className="mr-3 text-3xl">📝</span>
              Description
            </h3>
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 hover:border-blue-300/60 transition-all duration-300 hover:shadow-lg">
              <p className="text-slate-700 leading-relaxed text-lg">{item.description}</p>
            </div>
          </div>

          {/* Metadata */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 mb-12 hover:border-blue-300/60 transition-all duration-300 hover:shadow-lg">
            <h3 className="text-xl font-semibold text-slate-700 mb-6 flex items-center">
              <span className="mr-3 text-2xl">📊</span>
              Book Information
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200/60">
                <span className="font-medium text-slate-600 block mb-2">Created</span>
                <p className="text-slate-800 font-semibold">{formatDate(item.createdAt)}</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200/60">
                <span className="font-medium text-slate-600 block mb-2">Last Updated</span>
                <p className="text-slate-800 font-semibold">{formatDate(item.updatedAt)}</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200/60">
                <span className="font-medium text-slate-600 block mb-2">Book ID</span>
                <p className="text-slate-800 font-mono text-xs font-semibold">{item._id.slice(-8)}</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200/60">
                <span className="font-medium text-slate-600 block mb-2">Status</span>
                <p className="text-slate-800 font-semibold">{item.inStock ? 'Available' : 'Unavailable'}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to={`/edit-item/${item._id}`}
              className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-center py-5 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-lg flex items-center justify-center"
            >
              <span className="mr-2">✏️</span>
              Edit Book
            </Link>
            
            <button 
              onClick={() => onDelete(item._id)}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-center py-5 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-lg flex items-center justify-center"
            >
              <span className="mr-2">🗑️</span>
              Delete Book
            </button>
            
            <Link 
              to="/items"
              className="flex-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-800 text-center py-5 rounded-2xl font-semibold transition-all duration-300 text-lg flex items-center justify-center"
            >
              <span className="mr-2">←</span>
              Back to Library
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ItemDetailsView