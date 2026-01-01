
// import { NextResponse } from 'next/server'

// export async function POST(request) {
//   try {
//     const { to, subject, message } = await request.json()

//     // Validate input
//     if (!to || !subject || !message) {
//       return NextResponse.json(
//         { error: 'Missing required fields: to, subject, message' },
//         { status: 400 }
//       )
//     }

//     // Validate email format
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//     if (!emailRegex.test(to)) {
//       return NextResponse.json(
//         { error: 'Invalid email address format' },
//         { status: 400 }
//       )
//     }

//     const apiKey = process.env.MAILGUN_API_KEY
//     const domain = process.env.MAILGUN_DOMAIN

//     if (!apiKey || !domain) {
//       console.error('Missing Mailgun configuration')
//       return NextResponse.json(
//         { error: 'Email service not configured' },
//         { status: 500 }
//       )
//     }

//     // Create form data for Mailgun API
//     const formData = new FormData()
//     formData.append('from', `Email App <mailgun@${domain}>`)
//     formData.append('to', to)
//     formData.append('subject', subject)
//     formData.append('text', message)

//     // Send email via Mailgun API
//     const response = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Basic ${Buffer.from(`api:${apiKey}`).toString('base64')}`
//       },
//       body: formData
//     })

//     if (!response.ok) {
//       const errorText = await response.text()
//       console.error('Mailgun API error:', errorText)
//       return NextResponse.json(
//         { error: 'Failed to send email' },
//         { status: response.status }
//       )
//     }

//     const result = await response.json()
    
//     return NextResponse.json({
//       success: true,
//       messageId: result.id,
//       message: 'Email sent successfully'
//     })

//   } catch (error) {
//     console.error('Send email error:', error)
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     )
//   }
// }



import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { from, to, subject, message } = await request.json()

    // Validate input
    if (!from || !to || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: from, to, subject, message' },
        { status: 400 }
      )
    }

    // Validate email formats
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(to)) {
      return NextResponse.json(
        { error: 'Invalid "to" email address format' },
        { status: 400 }
      )
    }
    if (!emailRegex.test(from)) {
      return NextResponse.json(
        { error: 'Invalid "from" email address format' },
        { status: 400 }
      )
    }

    const apiKey = process.env.MAILGUN_API_KEY
    const domain = process.env.MAILGUN_DOMAIN

    if (!apiKey || !domain) {
      console.error('Missing Mailgun configuration')
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    // Create form data for Mailgun API
    const formData = new FormData()
    formData.append('from', from)
    formData.append('to', to)
    formData.append('subject', subject)
    formData.append('text', message)

    // Send email via Mailgun API
    const response = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`api:${apiKey}`).toString('base64')}`
      },
      body: formData
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Mailgun API error:', errorText)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: response.status }
      )
    }

    const result = await response.json()
    
    return NextResponse.json({
      success: true,
      messageId: result.id,
      message: 'Email sent successfully'
    })

  } catch (error) {
    console.error('Send email error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}