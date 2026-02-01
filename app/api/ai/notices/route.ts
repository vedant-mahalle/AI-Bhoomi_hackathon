import { NextResponse } from 'next/server'

const AI_BACKEND_URL = process.env.AI_BACKEND_URL || 'http://127.0.0.1:8000'

export async function GET() {
  try {
    const response = await fetch(`${AI_BACKEND_URL}/notices`)

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch notices' },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Fetch Notices Error:', error)
    return NextResponse.json(
      { error: 'Failed to connect to AI backend' },
      { status: 500 }
    )
  }
}
