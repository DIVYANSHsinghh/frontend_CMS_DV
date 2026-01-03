const ContactItem = ({ contact, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{contact.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{contact.email}</p>
          <p className="text-sm text-gray-600">{contact.phone}</p>
          {contact.message && (
            <p className="text-sm text-gray-700 mt-2 italic">"{contact.message}"</p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Added: {formatDate(contact.createdAt)}
          </p>
        </div>
        <button
          onClick={() => onDelete(contact._id)}
          className="ml-4 px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default ContactItem

