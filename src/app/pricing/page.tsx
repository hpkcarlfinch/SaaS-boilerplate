import { PricingCards } from "@/components/pricing/pricing-cards";

const MONTHLY_PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_MONTHLY_PRICE_ID ?? "";

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Pricing</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          One simple plan for growing SaaS products.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Use this boilerplate as your launchpad. Swap pricing values, brand styles, and premium features to fit your product.
        </p>

        <div className="mt-8">
          <PricingCards monthlyPriceId={MONTHLY_PRICE_ID} />
        </div>
      </section>
    </main>
  );
}
