import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const HomeView = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Quickly find any book in your collection with our intelligent search and filtering system.',
      gradient: 'from-blue-500 to-indigo-500',
      delay: '300'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Built with modern technologies for optimal performance and seamless user experience.',
      gradient: 'from-indigo-500 to-purple-500',
      delay: '600'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Enjoy a premium, modern interface that makes managing your books a delightful experience.',
      gradient: 'from-purple-500 to-pink-500',
      delay: '900'
    }
  ]

  const stats = [
    { value: '100%', label: 'Responsive', icon: '📱' },
    { value: 'CRUD', label: 'Operations', icon: '🔄' },
    { value: 'MERN', label: 'Stack', icon: '⚛️' },
    { value: '∞', label: 'Possibilities', icon: '✨' }
  ]

  return (
    <div className="text-center max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-20">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl mb-10 shadow-2xl shadow-blue-500/25 transform hover:scale-110 transition-transform duration-500">
            <span className="text-6xl">📚</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-10 bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent leading-tight">
            BookVault
          </h1>
          <div className="w-48 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full mb-10 shadow-lg"></div>
        </div>

        <p className="text-xl md:text-2xl text-slate-700 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
          Your Premium Digital Library
        </p>
        <p className="text-lg text-slate-600 mb-20 max-w-2xl mx-auto leading-relaxed">
          Discover, organize, and manage your book collection with our elegant MERN stack application. 
          Built for book enthusiasts who appreciate both functionality and beautiful design.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-24">
          <Link 
            to="/items" 
            className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-12 py-6 rounded-3xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 min-w-[250px] text-xl"
          >
            <span className="relative z-10 flex items-center justify-center">
              📖 Explore Library
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Link>
          
          <Link 
            to="/add-item" 
            className="group relative bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-700 px-12 py-6 rounded-3xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl min-w-[250px] text-xl"
          >
            <span className="relative z-10 flex items-center justify-center">
              ✨ Add New Book
            </span>
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className={`grid md:grid-cols-3 gap-10 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {features.map((feature, index) => (
          <div 
            key={feature.title}
            className={`bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-10 hover:border-blue-300/60 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 group cursor-pointer ${
              hoveredFeature === index ? 'z-10' : ''
            }`}
            onMouseEnter={() => setHoveredFeature(index)}
            onMouseLeave={() => setHoveredFeature(null)}
            style={{
              animationDelay: `${feature.delay}ms`
            }}
          >
            <div className={`w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
              <span className="text-4xl">{feature.icon}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              {feature.description}
            </p>
            
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className={`mt-32 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-3xl p-12 shadow-2xl">
          <h3 className="text-4xl font-bold text-slate-800 mb-12">Why Choose BookVault?</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center group"
                style={{
                  animationDelay: `${index * 200}ms`
                }}
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-slate-600 font-medium text-lg mb-2">{stat.label}</div>
                <div className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  {stat.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className={`mt-32 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/60 rounded-3xl p-12 shadow-xl">
          <h3 className="text-3xl font-bold text-slate-800 mb-6">Ready to Get Started?</h3>
          <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of book lovers who are already organizing their collections with BookVault.
          </p>
          <Link 
            to="/add-item" 
            className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            🚀 Start Your Collection
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomeView