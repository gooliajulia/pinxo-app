import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <main>
      <p>Logged in as {user.email}</p>
      <a href="/api/auth/pinterest">Connect Pinterest</a>
    </main>
  )
}
