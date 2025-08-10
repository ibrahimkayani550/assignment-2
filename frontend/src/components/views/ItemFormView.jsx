import { useState, useEffect } from 'react'

const ItemFormView = ({ item, onSubmit, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    price: '',
    category: 'Fiction',
    publishedDate: '',
    inStock: true
  })

  const [errors, setErrors] = useState({})
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    if (item && isEditing) {
      setFormData({
        title: item.title || '',
        author: item.author || '',
        description: item.description || '',
        price: item.price || '',
        category: item.category || 'Fiction',
        publishedDate: item.publishedDate ? item.publishedDate.split('T')[0] : '',
        inStock: item.inStock !== undefined ? item.inStock : true
      })
    }
  }, [item, isEditing])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0'
    }

    if (!formData.publishedDate) {
      newErrors.publishedDate = 'Published date is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validateForm()) {
      setIsSubmitting(true)
      try {
        await onSubmit(formData)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const categories = ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'Biography', 'History', 'Other']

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
    <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl mb-8 shadow-2xl shadow-blue-500/25">
          <span className="text-4xl">{isEditing ? '✏️' : '✨'}</span>
        </div>
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
          {isEditing ? 'Edit Book' : 'Add New Book'}
        </h2>
        <p className="text-slate-600 text-lg leading-relaxed">
          {isEditing ? 'Update your book details below' : 'Fill in the details to add a new book to your collection'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-10 shadow-2xl">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              📖 Book Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 transition-all duration-300 text-lg ${
                errors.title ? 'border-red-300 ring-2 ring-red-200 bg-red-50' : 'border-slate-200 hover:border-blue-300 focus:bg-white'
              }`}
              placeholder="Enter the book title..."
            />
            {errors.title && (
              <p className="text-red-600 text-sm mt-3 flex items-center font-medium animate-pulse">
                <span className="mr-2">⚠️</span>
                {errors.title}
              </p>
            )}
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              👤 Author *
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 transition-all duration-300 text-lg ${
                errors.author ? 'border-red-300 ring-2 ring-red-200 bg-red-50' : 'border-slate-200 hover:border-blue-300 focus:bg-white'
              }`}
              placeholder="Author name..."
            />
            {errors.author && (
              <p className="text-red-600 text-sm mt-3 flex items-center font-medium animate-pulse">
                <span className="mr-2">⚠️</span>
                {errors.author}
              </p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              💰 Price *
            </label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-600 font-bold text-lg">$</span>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                className={`w-full pl-10 pr-5 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 transition-all duration-300 text-lg ${
                  errors.price ? 'border-red-300 ring-2 ring-red-200 bg-red-50' : 'border-slate-200 hover:border-blue-300 focus:bg-white'
                }`}
                placeholder="0.00"
              />
            </div>
            {errors.price && (
              <p className="text-red-600 text-sm mt-3 flex items-center font-medium animate-pulse">
                <span className="mr-2">⚠️</span>
                {errors.price}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              🏷️ Category *
            </label>
            <div className="relative">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 appearance-none cursor-pointer transition-all duration-300 text-lg focus:bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-white text-slate-800">
                    {getCategoryIcon(category)} {category}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Published Date */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              📅 Published Date *
            </label>
            <input
              type="date"
              name="publishedDate"
              value={formData.publishedDate}
              onChange={handleChange}
              className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 transition-all duration-300 text-lg ${
                errors.publishedDate ? 'border-red-300 ring-2 ring-red-200 bg-red-50' : 'border-slate-200 hover:border-blue-300 focus:bg-white'
              }`}
            />
            {errors.publishedDate && (
              <p className="text-red-600 text-sm mt-3 flex items-center font-medium animate-pulse">
                <span className="mr-2">⚠️</span>
                {errors.publishedDate}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              📝 Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 resize-none transition-all duration-300 text-lg ${
                errors.description ? 'border-red-300 ring-2 ring-red-200 bg-red-50' : 'border-slate-200 hover:border-blue-300 focus:bg-white'
              }`}
              placeholder="Enter a detailed description of the book..."
            />
            {errors.description && (
              <p className="text-red-600 text-sm mt-3 flex items-center font-medium animate-pulse">
                <span className="mr-2">⚠️</span>
                {errors.description}
              </p>
            )}
          </div>

          {/* Stock Status */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all duration-300">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
                className="w-6 h-6 text-blue-600 bg-slate-50 border-slate-300 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-300"
              />
              <label className="text-slate-800 font-medium flex items-center text-lg cursor-pointer">
                <span className="mr-3 text-2xl">{formData.inStock ? '✅' : '❌'}</span>
                {formData.inStock ? 'In Stock' : 'Out of Stock'}
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-16">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex-1 py-5 px-10 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg flex items-center justify-center ${
              isSubmitting 
                ? 'bg-slate-400 text-white cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white hover:shadow-blue-500/25'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                {isEditing ? 'Updating...' : 'Adding...'}
              </>
            ) : (
              <>
                <span className="mr-2">{isEditing ? '💾' : '✨'}</span>
                {isEditing ? 'Update Book' : 'Add Book'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-800 py-5 px-10 rounded-2xl font-semibold transition-all duration-300 text-lg flex items-center justify-center"
          >
            <span className="mr-2">❌</span>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default ItemFormView