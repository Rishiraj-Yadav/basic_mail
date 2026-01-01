'use client'
import { useState } from 'react'

export default function Inbox({ emails, onRefresh }) {
  const [selectedEmail, setSelectedEmail] = useState(null)
  const [isAddingTest, setIsAddingTest] = useState(false)

  const addTestEmail = async () => {
    setIsAddingTest(true)
    try {
      const response = await fetch('/api/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sender: 'test@example.com',
          subject: 'Test Email - ' + new Date().toLocaleTimeString(),
          message: 'This is a test email to verify the inbox is working correctly.\n\nTimestamp: ' + new Date().toLocaleString(),
          recipient: 'your-app@yourdomain.com'
        })
      })
      
      if (response.ok) {
        onRefresh() // Refresh the inbox
      }
    } catch (error) {
      console.error('Failed to add test email:', error)
    } finally {
      setIsAddingTest(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800">Inbox</h2>
        <div className="flex gap-2">
          <button
            onClick={addTestEmail}
            disabled={isAddingTest}
            className="bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-4 py-2 rounded-md transition-colors"
          >
            {isAddingTest ? 'Adding...' : 'Add Test Email'}
          </button>
          <button
            onClick={onRefresh}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Email List */}
      {emails.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-lg font-medium mb-2">No emails yet</h3>
          <p className="mb-4">When someone sends you an email, it will appear here.</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
            <p className="text-sm text-blue-800 font-medium mb-2">Your email address:</p>
            <code className="bg-blue-100 px-2 py-1 rounded text-blue-900">
              inbox@mail.codetodo.me
            </code>
            <p className="text-xs text-blue-600 mt-2">
              Send emails to this address to see them in your inbox
            </p>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {emails.map((email, index) => (
            <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">
                      {email.sender || 'Unknown Sender'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(email.timestamp)}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-800 mb-2">
                    {email.subject || 'No Subject'}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {truncateText(email.message || email.body || '')}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedEmail(email)}
                  className="ml-4 text-blue-500 hover:text-blue-700 text-sm font-medium"
                >
                  Read
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Email Modal */}
      {selectedEmail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                {selectedEmail.subject || 'No Subject'}
              </h3>
              <button
                onClick={() => setSelectedEmail(null)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="mb-4 space-y-2">
                <div>
                  <span className="font-medium text-gray-700">From: </span>
                  <span className="text-gray-600">{selectedEmail.sender || 'Unknown'}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Date: </span>
                  <span className="text-gray-600">{formatDate(selectedEmail.timestamp)}</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="whitespace-pre-wrap text-gray-800">
                  {selectedEmail.message || selectedEmail.body || 'No content available'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}