"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";

function OrderContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [order, setOrder] = useState<{ id: number; status: string } | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/orders/${id}`)
      .then((res) => res.ok ? res.json() : null)
      .then(setOrder)
      .catch(() => setOrder(null));
  }, [id]);

  if (!id) {
    return (
      <div className="pt-24 min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">No order ID</h1>
        <Link href="/" className="text-xscents-amber hover:underline">Go to shop</Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="pt-24 min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-gray-600">Loading order…</p>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Thank you for your order</h1>
        <p className="text-gray-600 mb-4">
          Order <span className="font-mono text-xscents-amber">#{order.id}</span> has been confirmed.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          We&apos;ll send a confirmation email shortly. Your fragrances are on their way.
        </p>
        <Link href="/" className="inline-flex items-center justify-center px-8 py-3 bg-xscents-amber text-white font-semibold rounded-lg hover:bg-xscents-gold">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-600">Loading…</p>
      </div>
    }>
      <OrderContent />
    </Suspense>
  );
}
