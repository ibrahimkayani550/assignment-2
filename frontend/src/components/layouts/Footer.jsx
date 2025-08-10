const Footer = () => {
  return (
    <footer className="bg-white/80 backdrop-blur-xl border-t border-slate-200/60 text-slate-600 py-16 mt-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220%200%2060%2060%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%230EA5E9%22 fill-opacity=%220.02%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
          <div className="flex items-center space-x-4 mb-8 lg:mb-0 group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-2xl font-bold">📚</span>
            </div>
            <div>
              <h3 className="font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent text-2xl">
                BookVault
              </h3>
              <p className="text-sm text-slate-500 font-medium">Premium Collection</p>
            </div>
          </div>
          
          <div className="text-center lg:text-right">
            <p className="text-lg text-slate-700 font-medium mb-3">
              &copy; 2025 BookVault. Crafted with ❤️ for book lovers.
            </p>
            <p className="text-sm text-slate-500">
              Built with React, Node.js & MongoDB
            </p>
          </div>
        </div>
        
        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-12"></div>
        
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="text-center md:text-left group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto md:mx-0 mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-2xl">🚀</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-4 text-lg">Features</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-center md:justify-start group-hover:text-blue-600 transition-colors duration-300">
                <span className="mr-2">📖</span>
                Smart Search
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-blue-600 transition-colors duration-300">
                <span className="mr-2">⚡</span>
                Lightning Fast
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-blue-600 transition-colors duration-300">
                <span className="mr-2">🎨</span>
                Beautiful Design
              </li>
            </ul>
          </div>
          
          <div className="text-center md:text-left group">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto md:mx-0 mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-2xl">💻</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-4 text-lg">Technology</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-center md:justify-start group-hover:text-indigo-600 transition-colors duration-300">
                <span className="mr-2">⚛️</span>
                React 18
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-indigo-600 transition-colors duration-300">
                <span className="mr-2">🟢</span>
                Node.js
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-indigo-600 transition-colors duration-300">
                <span className="mr-2">🍃</span>
                MongoDB
              </li>
            </ul>
          </div>
          
          <div className="text-center md:text-left group">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto md:mx-0 mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-2xl">🛠️</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-4 text-lg">Support</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-center md:justify-start group-hover:text-purple-600 transition-colors duration-300">
                <span className="mr-2">📧</span>
                Contact Us
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-purple-600 transition-colors duration-300">
                <span className="mr-2">📚</span>
                Documentation
              </li>
              <li className="flex items-center justify-center md:justify-start group-hover:text-purple-600 transition-colors duration-300">
                <span className="mr-2">🐛</span>
                Report Issues
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center pt-8 border-t border-slate-200/60">
          <p className="text-slate-500 text-sm">
            Made with modern web technologies and a passion for great user experiences.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer