import CheckoutForm from './CheckoutForm';

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ bundle?: string }> }) {
  const params = await searchParams;
  const bundle = ['309', '499', '999'].includes(params.bundle ?? '') ? params.bundle! : '499';
  return <CheckoutForm bundle={bundle} />;
}
