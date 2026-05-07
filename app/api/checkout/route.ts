import { NextRequest, NextResponse } from 'next/server'
import { dodo, DODO_PRODUCT_IDS, DodoProductKey, PRODUCT_METADATA } from '@/lib/dodo'
import { auth } from '@clerk/nextjs/server'
import { getProfileByClerkId } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    const body = await request.json()
    
    let productKey: DodoProductKey
    
    // Handle both { plan, billing } and { priceKey }
    if (body.priceKey) {
      productKey = body.priceKey as DodoProductKey
    } else if (body.plan && body.billing) {
      productKey = `${body.plan}_${body.billing}` as DodoProductKey
    } else {
      return NextResponse.json({ error: 'Missing plan or priceKey' }, { status: 400 })
    }

    const productId = DODO_PRODUCT_IDS[productKey]
    const metadata = PRODUCT_METADATA[productKey]

    if (!productId || !metadata) {
      return NextResponse.json({ error: 'Invalid product or plan' }, { status: 400 })
    }

    // Get user profile to pre-fill billing info
    let customerEmail: string | undefined
    let existingDodoCustomerId: string | undefined

    if (userId) {
      const profile = await getProfileByClerkId(userId)
      customerEmail = profile?.email
      existingDodoCustomerId = profile?.dodo_customer_id ?? undefined
    }

    const returnUrl = metadata.type === 'subscription' 
      ? `${process.env.NEXT_PUBLIC_SITE_URL}/thank-you?plan=${body.plan}&billing=${body.billing}`
      : `${process.env.NEXT_PUBLIC_SITE_URL}/products/success?product=${productKey}`

    // Common checkout data
    const checkoutData: any = {
      product_id: productId,
      quantity: 1,
      return_url: returnUrl,
      metadata: {
        product_key: productKey,
        clerk_user_id: userId ?? '',
        product_name: metadata.name,
        type: metadata.type,
      },
    }

    if (customerEmail) {
      checkoutData.customer = {
        email: customerEmail,
        ...(existingDodoCustomerId && { id: existingDodoCustomerId }),
      }
    }

    let response: any
    
    if (metadata.type === 'subscription') {
      response = await dodo.subscriptions.create({
        ...checkoutData,
        payment_link: true
      })
    } else {
      response = await dodo.payments.create({
        ...checkoutData,
        payment_link: true
      })
    }

    const checkoutUrl = response.payment_link ?? response.url

    return NextResponse.json({
      checkout_url: checkoutUrl,
      // For backward compatibility with some frontend code that might expect 'url'
      url: checkoutUrl 
    })
  } catch (error) {
    console.error('Dodo checkout error:', error)
    return NextResponse.json(
      { error: 'Checkout creation failed' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'
