// 'use client'
// import { useState } from 'react'

// export default function EmailForm() {
//   const [formData, setFormData] = useState({
//     to: '',
//     subject: '',
//     message: ''
//   })
//   const [isLoading, setIsLoading] = useState(false)
//   const [status, setStatus] = useState({ type: '', message: '' })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setIsLoading(true)
//     setStatus({ type: '', message: '' })

//     try {
//       const response = await fetch('/api/send-email', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(formData)
//       })

//       const result = await response.json()

//       if (response.ok) {
//         setStatus({
//           type: 'success',
//           message: 'Email sent successfully!'
//         })
//         setFormData({ to: '', subject: '', message: '' })
//       } else {
//         setStatus({
//           type: 'error',
//           message: result.error || 'Failed to send email'
//         })
//       }
//     } catch (error) {
//       setStatus({
//         type: 'error',
//         message: 'Network error. Please try again.'
//       })
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-lg p-6">
//       <h2 className="text-2xl font-semibold mb-6 text-gray-800">Send Email</h2>
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
//             To
//           </label>
//           <input
//             type="email"
//             id="to"
//             name="to"
//             value={formData.to}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             placeholder="recipient@example.com"
//           />
//         </div>

//         <div>
//           <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
//             Subject
//           </label>
//           <input
//             type="text"
//             id="subject"
//             name="subject"
//             value={formData.subject}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             placeholder="Email subject"
//           />
//         </div>

//         <div>
//           <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
//             Message
//           </label>
//           <textarea
//             id="message"
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             required
//             rows={6}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//             placeholder="Type your message here..."
//           />
//         </div>

//         {/* Status Messages */}
//         {status.message && (
//           <div className={`p-4 rounded-md ${
//             status.type === 'success' 
//               ? 'bg-green-50 text-green-700 border border-green-200' 
//               : 'bg-red-50 text-red-700 border border-red-200'
//           }`}>
//             {status.message}
//           </div>
//         )}

//         <button
//           type="submit"
//           disabled={isLoading}
//           className={`w-full py-3 px-4 rounded-md font-medium transition-all ${
//             isLoading
//               ? 'bg-gray-400 cursor-not-allowed'
//               : 'bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
//           } text-white`}
//         >
//           {isLoading ? (
//             <div className="flex items-center justify-center">
//               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//               Sending...
//             </div>
//           ) : (
//             'Send Email'
//           )}
//         </button>
//       </form>
//     </div>
//   )
// }





'use client'
import { useState } from 'react'

export default function EmailForm() {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    subject: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Email sent successfully!'
        })
        setFormData({ from: '', to: '', subject: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          message: result.error || 'Failed to send email'
        })
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Send Email</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-2">
            From
          </label>
          <input
            type="email"
            id="from"
            name="from"
            value={formData.from}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="your-email@yourdomain.com"
          />
          <p className="text-xs text-gray-500 mt-1">
            Must be from your verified Mailgun domain
          </p>
        </div>

        <div>
          <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
            To
          </label>
          <input
            type="email"
            id="to"
            name="to"
            value={formData.to}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="recipient@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Email subject"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="Type your message here..."
          />
        </div>

        {/* Status Messages */}
        {status.message && (
          <div className={`p-4 rounded-md ${
            status.type === 'success' 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-md font-medium transition-all ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
          } text-white`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Sending...
            </div>
          ) : (
            'Send Email'
          )}
        </button>
      </form>
    </div>
  )
}