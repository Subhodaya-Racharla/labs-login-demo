import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 })
  }

  if (username.length < 3) {
    return NextResponse.json({ error: 'Username must be at least 3 characters.' }, { status: 400 })
  }

  if (password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 })
  }

  // Check if username already exists
  const { data: existing } = await supabase
    .from('demo_users')
    .select('id')
    .eq('username', username.toLowerCase())
    .single()

  if (existing) {
    return NextResponse.json({ error: 'Username already taken. Please choose another.' }, { status: 409 })
  }

  const { error } = await supabase
    .from('demo_users')
    .insert({ username: username.toLowerCase(), password })

  if (error) {
    return NextResponse.json({ error: 'Failed to create account. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
