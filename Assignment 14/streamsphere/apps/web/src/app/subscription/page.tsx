
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { Check, Crown, CreditCard } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  device_limit: number;
  description?: string;
}

export default function SubscriptionPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [subscription, setSubscription] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlans() {
      try {
        const result = await apiRequest<{ data: Plan[] }>("/subscriptions/plans");
        setPlans(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load plans.");
      }

      try {
        const current = await apiRequest<{ data: unknown }>(
          "/subscriptions/my-subscription"
        );
        setSubscription(current.data ?? null);
      } catch {
        setSubscription(null);
      } finally {
        setLoading(false);
      }
    }

    loadPlans();
  }, []);

  async function activatePlan(planId: string) {
    setMessage("");
    setError("");

    try {
      const result = await apiRequest<{ message?: string }>(
        "/subscriptions/sandbox/activate",
        {
          method: "POST",
          body: JSON.stringify({ plan_id: planId }),
        }
      );

      setMessage(result.message || "Sandbox subscription activated.");
      const current = await apiRequest<{ data: unknown }>(
        "/subscriptions/my-subscription"
      );
      setSubscription(current.data ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Activation failed.");
    }
  }

  return (
    <div className="page-container">
      <span className="eyebrow">STREAM WITHOUT LIMITS</span>
      <h1 style={{ fontSize: 40, marginTop: 10 }}>Choose Your Plan</h1>
      <p className="muted">
        Find the subscription that suits your entertainment needs.
      </p>

      {loading ? (
        <div className="empty-state">Loading subscription plans...</div>
      ) : (
        <div className="content-grid" style={{ marginTop: 35 }}>
          {plans.map((plan) => (
            <div className="content-card" key={plan.id}>
              <div className="content-info" style={{ padding: 25 }}>
                <Crown size={35} color="#a78bfa" />
                <h2 style={{ marginTop: 20 }}>{plan.name}</h2>

                <h1 style={{ fontSize: 38, margin: "18px 0" }}>
                  ₹{plan.price}
                  <span className="muted" style={{ fontSize: 14 }}>/ month</span>
                </h1>

                <p>{plan.description || "Enjoy StreamSphere entertainment."}</p>

                <p style={{ marginTop: 20 }}>
                  <Check size={16} style={{ display: "inline" }} />{" "}
                  Up to {plan.device_limit} devices
                </p>

                <button
                  className="primary-button"
                  onClick={() => activatePlan(plan.id)}
                >
                  <CreditCard size={17} />
                  Activate with Sandbox
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="section-heading">
        <h2>Current Subscription</h2>
      </div>

      <div className="empty-state">
        {subscription
          ? JSON.stringify(subscription, null, 2)
          : "No active subscription information available. Sign in to view your subscription."}
      </div>

      <p className="muted" style={{ marginTop: 15 }}>
        Sandbox activation is for testing only. It does not process real payments.
      </p>
    </div>
  );
}
