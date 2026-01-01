'use client'
import { useState, useEffect } from 'react'
import EmailForm from './components/EmailForm'
import Inbox from './components/Inbox'

export default function Home() {
  const [activeTab, setActiveTab] = useState('send')
  const [emails, setEmails] = useState([])
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  // Fetch emails for inbox
  const fetchEmails = async () => {
    try {
      const response = await fetch('/api/emails')
      if (response.ok) {
        const data = await response.json()
        setEmails(data)
      }
    } catch (error) {
      console.error('Failed to fetch emails:', error)
    }
  }

  useEffect(() => {
    if (activeTab === 'inbox') {
      fetchEmails()
    }
  }, [activeTab, refreshTrigger])

  const refreshInbox = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Email Manager
        </h1>
        
        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('send')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'send'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-500'
              }`}
            >
              Send Email
            </button>
            <button
              onClick={() => setActiveTab('inbox')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'inbox'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-500'
              }`}
            >
              Inbox ({emails.length})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'send' && <EmailForm />}
          {activeTab === 'inbox' && (
            <Inbox emails={emails} onRefresh={refreshInbox} />
          )}
        </div>
      </div>
    </div>
  )
}