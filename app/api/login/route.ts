import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 })
  }

  const { data: user } = await supabase
    .from('demo_users')
    .select('id, password')
    .eq('username', username.toLowerCase())
    .eq('password', password)
    .single()

  if (!user) {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 })
  }

  return NextResponse.json({ success: true })
}
