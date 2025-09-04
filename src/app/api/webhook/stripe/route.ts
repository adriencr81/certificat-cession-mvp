import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { updateCertificate, getCertificate, createLead } from '../../../../lib/supabase';
import { generateCerfaPDF } from '../../../../lib/generatePDF';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const certificateId = session.metadata?.certificate_id;

    if (!certificateId) {
      console.error('No certificate ID in session metadata');
      return NextResponse.json({ error: 'No certificate ID' }, { status: 400 });
    }

    try {
      // Update certificate status
      await updateCertificate(certificateId, {
        payment_status: 'paid',
        stripe_payment_id: session.payment_intent as string,
        pdf_generated_at: new Date().toISOString(),
      });

      // Get certificate data
      const certificate = await getCertificate(certificateId);

      // Generate PDF
      const pdf = generateCerfaPDF(certificate);
      
      // Create lead if consent given
      if (certificate.lead_consent) {
        await createLead({
          certificate_id: certificateId,
          email: certificate.email,
          phone: certificate.phone,
          vehicle_info: {
            brand: certificate.vehicle_brand,
            model: certificate.vehicle_model,
            year: certificate.vehicle_year,
            price: certificate.sale_price,
          },
          location: extractDepartmentFromAddress(certificate.seller_address),
          lead_type: ['assurance', 'reprise'], // Default types
        });
      }

      // Send confirmation email (implement your email service)
      await sendConfirmationEmail(certificate.email, pdf);

      console.log('Payment processed successfully for certificate:', certificateId);
    } catch (error) {
      console.error('Error processing payment:', error);
      return NextResponse.json({ error: 'Processing error' }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}

// Helper functions
function extractDepartmentFromAddress(address: string): string {
  const match = address.match(/\b(\d{5})\b/);
  if (match) {
    return match[1].substring(0, 2);
  }
  return 'Unknown';
}

async function sendConfirmationEmail(email: string, pdf: any) {
  // Implement your email service (SendGrid, Resend, etc.)
  console.log('Sending confirmation email to:', email);
  // This is where you'd integrate with your email service
}