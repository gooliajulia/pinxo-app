import { exchangeCodeForToken } from '@/utils/pinterest'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')

  const cookieStore = await cookies()
  const storedState = cookieStore.get('pinterest_oauth_state')?.value

  if (!code || !state || state !== storedState) {
    return NextResponse.json({ error: 'Invalid OAuth state' }, { status: 400 })
  }

  try {
    const accessToken = await exchangeCodeForToken(code)

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return NextResponse.redirect(new URL('/login', request.url))

    await supabase
      .from('profiles')
      .update({ pinterest_access_token: accessToken })
      .eq('id', user.id)

    return NextResponse.redirect(new URL('/onboarding/boards', request.url))
  } catch (error) {
    console.error('Pinterest OAuth error:', error)
    return NextResponse.json({ error: 'OAuth failed' }, { status: 500 })
  }
}
