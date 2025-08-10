import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ItemFormView from '../components/views/ItemFormView'

const AddItemPage = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    try {
      setLoading(true)
      setError('')
      
      await axios.post('/api/items', formData)
      navigate('/items')
    } catch (err) {
      if (err.response?.data?.errors) {
        setError(err.response.data.errors.join(', '))
      } else {
        setError('Failed to add book. Please try again.')
      }
      console.error('Error adding item:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Add New Book</h1>
          <p className="text-lg text-gray-600">Fill in the details below to add a new book to your collection</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-50 border-l-4 border-red-500 p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-red-800 font-semibold">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Loading Message */}
        {loading && (
          <div className="max-w-2xl mx-auto mb-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="animate-spin h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-blue-800 font-semibold">Adding book to your collection...</p>
              </div>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white text-center">Book Information</h2>
            <p className="text-blue-100 text-center mt-2">Please provide accurate details about the book</p>
          </div>
          
          <div className="p-8">
            <ItemFormView onSubmit={handleSubmit} />
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 max-w-2xl mx-auto">
          <p className="text-gray-500 text-sm bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block shadow-sm">
            💡 Make sure all information is correct before submitting. You can edit these details later if needed.
          </p>
        </div>
      </div>
    </div>
  )
}
export default AddItemPage