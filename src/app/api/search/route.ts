import { NextRequest, NextResponse } from 'next/server'
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const res = await fetch(`http://localhost:3001/search?q=${encodeURIComponent(q)}`)
  return NextResponse.json(await res.json())
}
