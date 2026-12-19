import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { connectToDatabase } from '@/lib/db'
import User from '@/lib/models/User'
// Notice: We completely removed the Portfolio import!

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // Get the headers sent by Clerk
  const headerPayload = await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', { status: 400 })
  }

  const body = await req.text()
  const wh = new Webhook(WEBHOOK_SECRET)
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error occured', { status: 400 })
  }

  const eventType = evt.type

  // WHEN A NEW USER SIGNS UP
  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name } = evt.data

    const email = email_addresses.find(item => item.id === evt.data.primary_email_address_id)?.email_address
    if (!email) return new Response("Missing primary email", { status: 400 })
    const name = `${first_name || ''} ${last_name || ''}`.trim() || 'New Developer'

    try {
      await connectToDatabase()

      await User.updateOne(
        { clerkId: id },
        { $setOnInsert: { name, email } },
        { upsert: true }
      )
    } catch {
      return new Response("Account setup failed", { status: 503 })
    }
  }

  return new Response(null, { status: 200 })
}
