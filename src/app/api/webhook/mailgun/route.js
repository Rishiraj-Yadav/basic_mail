import { NextResponse } from 'next/server'
import crypto from 'crypto'

// Initialize global email storage
if (!global.receivedEmails) {
  global.receivedEmails = []
}

export async function POST(request) {
  try {
    console.log('🔥 Webhook called!')
    console.log('Headers:', Object.fromEntries(request.headers.entries()))
    
    // Get the raw body for signature verification
    const body = await request.text()
    console.log('Raw body received:', body.substring(0, 200) + '...')
    
    // Parse the form data
    const formData = new URLSearchParams(body)
    console.log('Parsed form data keys:', Array.from(formData.keys()))
    
    // Extract email data from webhook
    const emailData = {
      messageId: formData.get('Message-Id') || `msg-${Date.now()}`,
      sender: formData.get('sender') || formData.get('From') || formData.get('from'),
      recipient: formData.get('recipient') || formData.get('To') || formData.get('to'),
      subject: formData.get('Subject') || formData.get('subject') || 'No Subject',
      body: formData.get('body-plain') || formData.get('stripped-text') || formData.get('body-html') || 'No content',
      html: formData.get('body-html') || formData.get('stripped-html'),
      timestamp: new Date().toISOString(),
      attachmentCount: parseInt(formData.get('attachment-count') || '0'),
      eventType: formData.get('event') || 'received'
    }

    console.log('📧 Email data extracted:', {
      from: emailData.sender,
      to: emailData.recipient,
      subject: emailData.subject,
      timestamp: emailData.timestamp
    })

    // Store the email in global storage
    global.receivedEmails.unshift(emailData)

    // Keep only last 100 emails to prevent memory issues
    if (global.receivedEmails.length > 100) {
      global.receivedEmails.splice(100)
    }

    console.log(`✅ Email stored! Total emails: ${global.receivedEmails.length}`)

    return NextResponse.json({ 
      success: true, 
      message: 'Email received and stored',
      emailCount: global.receivedEmails.length
    })

  } catch (error) {
    console.error('❌ Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed', details: error.message },
      { status: 500 }
    )
  }
}

// GET method for testing
export async function GET() {
  return NextResponse.json({
    message: 'Mailgun webhook endpoint is working!',
    emailCount: global.receivedEmails?.length || 0,
    timestamp: new Date().toISOString()
  })
}