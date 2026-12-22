
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Product {
  id: number;
  name: string;
  category: string;
  coverage: number;
  premium: number;
  description: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<Product[]>("/products")
      .then(setProducts)
      .catch(() => setError("Unable to load insurance products."));
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-blue-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm text-slate-500">InsureCore / Products</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Insurance Products
          </h1>
          <p className="mt-2 text-slate-500">
            Explore insurance plans and available coverage.
          </p>
        </div>

        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {product.category}
                </span>
                <span className="text-3xl text-blue-600">◈</span>
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                {product.name}
              </h2>

              <p className="mt-2 min-h-12 text-sm text-slate-500">
                {product.description}
              </p>

              <div className="mt-6 border-t pt-5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Coverage Amount</span>
                  <strong>₹{product.coverage.toLocaleString("en-IN")}</strong>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-slate-500">Annual Premium</span>
                  <strong className="text-blue-700">
                    ₹{product.premium.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <Link
                href="/quotes"
                className="mt-6 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
              >
                Request a Quote
              </Link>
            </div>
          ))}
        </div>

        {products.length === 0 && !error && (
          <p className="mt-10 text-center text-slate-500">
            Loading insurance products...
          </p>
        )}
      </div>
    </main>
  );
}
