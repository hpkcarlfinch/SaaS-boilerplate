"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { createCheckoutSession } from "@/lib/billing-client";
import { useAuth } from "@/hooks/use-auth";

type PricingCardsProps = {
  monthlyPriceId: string;
};

export function PricingCards({ monthlyPriceId }: PricingCardsProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      router.push("/login?next=/pricing");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      const data = await createCheckoutSession(monthlyPriceId);
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to open checkout.");
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Free</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-900">$0</h3>
        <p className="mt-1 text-sm text-slate-600">Perfect for testing and small projects.</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-700">
          <li>Unlimited basic projects</li>
          <li>Email/password and Google auth</li>
          <li>Community support</li>
        </ul>
      </article>

      <article className="rounded-2xl border border-cyan-200 bg-cyan-50 p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">Pro</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-950">$29/mo</h3>
        <p className="mt-1 text-sm text-slate-700">For SaaS products that need premium controls.</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-800">
          <li>Everything in Free</li>
          <li>Premium feature flags</li>
          <li>Priority support + roadmap voting</li>
        </ul>
        <button
          type="button"
          disabled={isLoading}
          onClick={handleUpgrade}
          className="mt-6 rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:opacity-60"
        >
          {isLoading ? "Redirecting..." : "Start Pro"}
        </button>
        {error && <p className="mt-3 text-sm text-rose-700">{error}</p>}
      </article>
    </div>
  );
}
