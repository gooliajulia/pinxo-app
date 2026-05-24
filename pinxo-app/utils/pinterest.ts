const PINTEREST_AUTH_URL = 'https://www.pinterest.com/oauth/'
const PINTEREST_TOKEN_URL = 'https://api.pinterest.com/v5/oauth/token'

export function getPinterestAuthURL(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.PINTEREST_CLIENT_ID!,
    redirect_uri: process.env.PINTEREST_REDIRECT_URI!,
    response_type: 'code',
    scope: 'boards:read,pins:read',
    state,
  })
  return `${PINTEREST_AUTH_URL}?${params.toString()}`
}

export async function exchangeCodeForToken(code: string): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.PINTEREST_CLIENT_ID}:${process.env.PINTEREST_CLIENT_SECRET}`
  ).toString('base64')

  const response = await fetch(PINTEREST_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: process.env.PINTEREST_REDIRECT_URI!,
    }),
  })

  const data = await response.json()
  if (!response.ok) throw new Error(data.message ?? 'Token exchange failed')
  return data.access_token
}
