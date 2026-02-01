import { NextResponse } from "next/server"

const disabledResponse = () =>
  NextResponse.json(
    { error: "Templates have been removed from this build." },
    { status: 410 },
  )

export async function GET() {
  return disabledResponse()
}

export async function POST() {
  return disabledResponse()
}

export async function DELETE() {
  return disabledResponse()
}
