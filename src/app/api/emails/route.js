// import { NextResponse } from 'next/server'

// // Import the emails array from the webhook handler
// // In production, this would query a database instead
// let receivedEmails = []

// // Try to import from webhook handler, but handle if it doesn't exist yet
// try {
//   const webhookModule = await import('../webhook/mailgun/route.js')
//   receivedEmails = webhookModule.receivedEmails || []
// } catch (error) {
//   // Webhook handler might not be loaded yet, start with empty array
//   receivedEmails = []
// }

// export async function GET(request) {
//   try {
//     // In production, you would query your database here
//     // For now, we'll return the in-memory emails
    
//     // Format emails for frontend consumption
//     const formattedEmails = receivedEmails.map(email => ({
//       id: email.messageId || Math.random().toString(36),
//       sender: email.sender,
//       subject: email.subject,
//       message: email.body,
//       html: email.html,
//       timestamp: email.timestamp,
//       recipient: email.recipient,
//       attachmentCount: email.attachmentCount || 0
//     }))

//     return NextResponse.json(formattedEmails)

//   } catch (error) {
//     console.error('Get emails error:', error)
//     return NextResponse.json(
//       { error: 'Failed to retrieve emails' },
//       { status: 500 }
//     )
//   }
// }

// // Also handle POST requests to manually add test emails (for development)
// export async function POST(request) {
//   try {
//     const testEmail = await request.json()
    
//     const emailData = {
//       messageId: `test-${Date.now()}`,
//       sender: testEmail.sender || 'test@example.com',
//       subject: testEmail.subject || 'Test Email',
//       body: testEmail.message || 'This is a test email.',
//       timestamp: new Date().toISOString(),
//       recipient: testEmail.recipient || 'you@yourdomain.com'
//     }

//     receivedEmails.unshift(emailData)

//     return NextResponse.json({ 
//       success: true, 
//       message: 'Test email added',
//       email: emailData 
//     })

//   } catch (error) {
//     console.error('Add test email error:', error)
//     return NextResponse.json(
//       { error: 'Failed to add test email' },
//       { status: 500 }
//     )
//   }
// }





import { NextResponse } from 'next/server'

// Access global in-memory storage
const getReceivedEmails = () => {
  if (!global.receivedEmails) {
    global.receivedEmails = []
  }
  return global.receivedEmails
}

export async function GET(request) {
  try {
    const receivedEmails = getReceivedEmails()
    
    // Format emails for frontend consumption
    const formattedEmails = receivedEmails.map(email => ({
      id: email.messageId || Math.random().toString(36),
      sender: email.sender,
      subject: email.subject,
      message: email.body,
      html: email.html,
      timestamp: email.timestamp,
      recipient: email.recipient,
      attachmentCount: email.attachmentCount || 0
    }))

    return NextResponse.json(formattedEmails)

  } catch (error) {
    console.error('Get emails error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve emails' },
      { status: 500 }
    )
  }
}

// Also handle POST requests to manually add test emails (for development)
export async function POST(request) {
  try {
    const testEmail = await request.json()
    const receivedEmails = getReceivedEmails()
    
    const emailData = {
      messageId: `test-${Date.now()}`,
      sender: testEmail.sender || 'test@example.com',
      subject: testEmail.subject || 'Test Email',
      body: testEmail.message || 'This is a test email.',
      timestamp: new Date().toISOString(),
      recipient: testEmail.recipient || 'you@yourdomain.com'
    }

    receivedEmails.unshift(emailData)

    return NextResponse.json({ 
      success: true, 
      message: 'Test email added',
      email: emailData 
    })

  } catch (error) {
    console.error('Add test email error:', error)
    return NextResponse.json(
      { error: 'Failed to add test email' },
      { status: 500 }
    )
  }
}