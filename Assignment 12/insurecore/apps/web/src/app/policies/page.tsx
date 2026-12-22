
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

interface Policy {
  id: number;
  customer: string;
  product: string;
  policyNumber: string;
  coverage: number;
  premium: number;
  status: string;
}

interface Product {
  id: number;
  name: string;
  coverage: number;
  premium: number;
}

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<Policy[]>("/policies")
      .then(setPolicies)
      .catch(() => setError("Unable to load policies."));

    apiRequest<Product[]>("/products")
      .then((items) => {
        setProducts(items);
        if (items.length > 0) setProduct(items[0].name);
      })
      .catch(() => setError("Unable to load products."));
  }, []);

  const selectedProduct = products.find((item) => item.name === product);

  async function issuePolicy(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!selectedProduct) {
      setError("Please select an insurance product.");
      return;
    }

    try {
      const result = await apiRequest<{ policy: Policy }>("/policies", {
        method: "POST",
        body: JSON.stringify({
          customer,
          product: selectedProduct.name,
          coverage: selectedProduct.coverage,
          premium: selectedProduct.premium,
        }),
      });

      setPolicies((previous) => [...previous, result.policy]);
      setCustomer("");
      setMessage("Insurance policy issued successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to issue policy.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-blue-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm text-slate-500">InsureCore / Policies</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Policy Management
          </h1>
          <p className="mt-2 text-slate-500">
            View and issue insurance policies.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <form onSubmit={issuePolicy} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Issue New Policy</h2>

            <label className="mt-5 block text-sm font-medium">Customer Name</label>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Enter customer name"
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <label className="mt-5 block text-sm font-medium">Insurance Product</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="mt-2 w-full rounded-lg border bg-white p-3"
            >
              {products.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>

            {selectedProduct && (
              <div className="mt-5 rounded-xl bg-blue-50 p-4">
                <p className="text-sm text-slate-500">Coverage</p>
                <p className="font-bold">₹{selectedProduct.coverage.toLocaleString("en-IN")}</p>
                <p className="mt-3 text-sm text-slate-500">Annual Premium</p>
                <p className="text-xl font-bold text-blue-700">₹{selectedProduct.premium.toLocaleString("en-IN")}</p>
              </div>
            )}

            {message && <p className="mt-4 text-sm text-green-700">{message}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={!selectedProduct}
              className="mt-6 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              Issue Policy
            </button>
          </form>

          <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-xl font-bold">Insurance Policies</h2>
            <p className="mt-1 text-sm text-slate-500">
              All registered policy records
            </p>

            <div className="mt-5 space-y-4">
              {policies.map((policy) => (
                <div key={policy.id} className="rounded-xl border p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{policy.customer}</h3>
                      <p className="mt-1 text-sm text-slate-500">{policy.product}</p>
                    </div>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {policy.status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <p>Policy Number: <strong>{policy.policyNumber}</strong></p>
                    <p>Coverage: <strong>₹{policy.coverage.toLocaleString("en-IN")}</strong></p>
                    <p>Annual Premium: <strong>₹{policy.premium.toLocaleString("en-IN")}</strong></p>
                  </div>
                </div>
              ))}

              {policies.length === 0 && (
                <p className="py-8 text-center text-slate-500">
                  No policies available.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
