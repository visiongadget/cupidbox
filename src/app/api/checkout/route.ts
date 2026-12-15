import { NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const inputSchema = z.object({
  bundle: z.enum(['309', '499', '999']),
  name: z.string().trim().max(80).optional().default(''),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().trim().email().max(160),
  coupon: z.string().trim().max(32).optional().default(''),
});

const bundles = {
  '309': { label: 'Essentials', apps: 4, amount: '309.00' },
  '499': { label: 'Creator', apps: 11, amount: '499.00' },
  '999': { label: 'Elite', apps: 13, amount: '999.00' },
} as const;

export async function POST(request: Request) {
  const parsed = inputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid details' }, { status: 400 });

  const apiKey = process.env.PAYPLUS_API_KEY;
  const baseUrl = process.env.PAYPLUS_BASE_URL ?? 'https://api.payplus.live/api/v2';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!apiKey || !siteUrl || !process.env.DATABASE_URL) {
    return NextResponse.json({ error: 'Checkout is not configured yet. Please contact support.' }, { status: 503 });
  }

  const { bundle, name, phone, email, coupon } = parsed.data;
  // Coupon handling is intentionally not guessed; only configured server-side coupons should be applied.
  if (coupon) return NextResponse.json({ error: 'Coupon support is not configured yet.' }, { status: 400 });
  const plan = bundles[bundle];
  const ref = `CB-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString('hex').toUpperCase()}`;
  const callback = new URL('/thank-you', siteUrl);
  callback.searchParams.set('ref', ref);

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/payin/create`, {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        amount: plan.amount,
        merchantOrderId: ref,
        returnUrl: callback.toString(),
        customerReference: phone,
        customer: { name: name || 'Customer', email, phone },
        customerMeta: { bundle: plan.label, apps: String(plan.apps), email, phone },
        ...(name ? { username: name } : {}),
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('PayPlus checkout rejected request', response.status, payload?.requestId ?? '');
      return NextResponse.json({ error: 'Unable to start payment right now. Please try again.' }, { status: 502 });
    }
    const data = payload?.data ?? payload;
    if (typeof data?.paymentUrl !== 'string' || !data.paymentUrl.startsWith('https://')) {
      return NextResponse.json({ error: 'Payment provider returned an invalid checkout URL.' }, { status: 502 });
    }
    await prisma.order.create({
      data: {
        ref, bundle, label: plan.label, apps: plan.apps, amount: plan.amount,
        payableAmount: data.payableAmount ? String(data.payableAmount) : null,
        name: name || null, phone, email, status: 'CREATED',
        payplusOrderId: data.orderId ? String(data.orderId) : null,
        expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
      },
    });
    return NextResponse.json({ paymentUrl: data.paymentUrl, orderRef: ref, payableAmount: data.payableAmount ?? plan.amount });
  } catch (error) {
    console.error('Checkout exception', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ error: 'Payment service is busy. Please try again shortly.' }, { status: 502 });
  }
}
