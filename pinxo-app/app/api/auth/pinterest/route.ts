import { getPinterestAuthURL } from '@/utils/pinterest'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  const state = crypto.randomUUID()

  const cookieStore = await cookies()
  cookieStore.set('pinterest_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 10,
    path: '/',
  })

  return NextResponse.redirect(getPinterestAuthURL(state))
}
