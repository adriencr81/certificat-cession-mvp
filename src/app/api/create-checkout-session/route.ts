import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { CERTIFICATE_PRICE, CURRENCY } from '../../../lib/constants';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function POST(request: NextRequest) {
  try {
    const { certificateId } = await request.json();

    if (!certificateId) {
      return NextResponse.json(
        { error: 'Certificate ID is required' },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/generator?step=4`,
      metadata: {
        certificate_id: certificateId,
      },
      line_items: [
        {
          price_data: {
            currency: CURRENCY.toLowerCase(),
            product_data: {
              name: 'Certificat de cession Cerfa 15776',
              description: 'Document officiel conforme à la réglementation française',
              images: [`${process.env.NEXT_PUBLIC_APP_URL}/certificate-preview.png`],
            },
            unit_amount: Math.round(CERTIFICATE_PRICE * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      customer_email: undefined, // Will be filled from certificate data
      payment_intent_data: {
        metadata: {
          certificate_id: certificateId,
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}