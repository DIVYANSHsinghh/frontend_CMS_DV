import { useState, useEffect } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import API_URL from './config/api'

function App() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/contacts?sortBy=createdAt&order=desc`)
      const data = await response.json()
      setContacts(data)
    } catch (error) {
      console.error('Error fetching contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  const handleContactAdded = (newContact) => {
    setContacts([newContact, ...contacts])
    setSuccessMessage('Contact added successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleContactDeleted = (id) => {
    setContacts(contacts.filter(contact => contact._id !== id))
    setSuccessMessage('Contact deleted successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Contact Management System
        </h1>
        
        {successMessage && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ContactForm onContactAdded={handleContactAdded} />
          </div>
          <div>
            <ContactList 
              contacts={contacts} 
              loading={loading}
              onContactDeleted={handleContactDeleted}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

