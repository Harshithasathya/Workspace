
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Play, ArrowLeft, Film } from "lucide-react";
import { apiRequest, Content } from "@/lib/api";

export default function ContentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);

  const [item, setItem] = useState<Content | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDetails() {
      try {
        const result = await apiRequest<{ data: Content }>(`/content/${id}`);
        setItem(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load content.");
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [id]);

  function startWatching() {
    if (!localStorage.getItem("streamsphere_token")) {
      router.push("/login");
      return;
    }

    router.push(`/player/${id}`);
  }

  if (loading) {
    return <div className="page-container">Loading content details...</div>;
  }

  if (error || !item) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <p>{error || "Content not found."}</p>
          <Link href="/" className="primary-button">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Link href="/" className="muted">
        <ArrowLeft size={16} style={{ display: "inline" }} /> Back to library
      </Link>

      <section className="hero" style={{ marginTop: 25 }}>
        <div className="hero-content">
          <span className="eyebrow">
            {item.category || "STREAMSPHERE ORIGINAL"}
          </span>

          <h1>{item.title}</h1>

          <p>{item.description || "Discover this title on StreamSphere."}</p>

          <div className="muted">
            {item.release_year || ""}
            {item.rating ? ` • ${item.rating}` : ""}
          </div>

          <button className="primary-button" onClick={startWatching}>
            <Play size={18} fill="currentColor" />
            Watch Now
          </button>
        </div>
      </section>

      <div className="section-heading">
        <h2>About this title</h2>
      </div>

      <div className="empty-state" style={{ textAlign: "left" }}>
        <Film size={25} />
        <h3>{item.title}</h3>
        <p>{item.description || "No additional description available."}</p>
        <p className="muted">Category: {item.category || "Not specified"}</p>
      </div>
    </div>
  );
}
