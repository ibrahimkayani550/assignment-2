import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState({ mongodb: false, json: true })
  const [isLoading, setIsLoading] = useState(true)

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const checkConnectionStatus = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/items/status')
        const data = await response.json()
        if (data.success) {
          setConnectionStatus(data.data)
        }
      } catch (error) {
        console.log('Failed to check connection status')
      } finally {
        setIsLoading(false)
      }
    }

    checkConnectionStatus()
  }, [])

  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-lg border-b border-slate-200/60 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-blue-500/25">
              <span className="text-white text-xl font-bold">📚</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                BookVault
              </h1>
              <p className="text-xs text-slate-500 font-medium">Premium Collection</p>
            </div>
          </Link>

          {/* Connection Status Indicator */}
          <div className="hidden md:flex items-center space-x-3 mr-4">
            {!isLoading && (
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${connectionStatus.mongodb ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs text-slate-600 font-medium">
                  {connectionStatus.mongodb ? 'MongoDB' : 'JSON'}
                </span>
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className={`relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/items" 
              className={`relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                isActive('/items') 
                  ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Library
            </Link>
            <Link 
              to="/add-item" 
              className="ml-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 border-0"
            >
              + Add Book
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="py-4 space-y-2 border-t border-slate-200">
            {/* Mobile Connection Status */}
            {!isLoading && (
              <div className="px-4 py-2 flex items-center justify-center space-x-2 bg-slate-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${connectionStatus.mongodb ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs text-slate-600 font-medium">
                  Data Source: {connectionStatus.mongodb ? 'MongoDB' : 'Local JSON'}
                </span>
              </div>
            )}
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/items" 
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                isActive('/items') 
                  ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Library
            </Link>
            <Link 
              to="/add-item" 
              onClick={() => setIsMenuOpen(false)}
              className="block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 text-center"
            >
              + Add Book
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar