
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import { UserCircle, History, CreditCard, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface User {
  id?: number;
  name?: string;
  email?: string;
  role?: string;
}

interface WatchItem {
  id?: number;
  title?: string;
  content_title?: string;
  updated_at?: string;
  progress?: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<WatchItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const token = localStorage.getItem("streamsphere_token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const storedUser = localStorage.getItem("streamsphere_user");

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        try {
          const result = await apiRequest<{ data: User }>("/profile");
          if (result.data) setUser(result.data);
        } catch {
          if (!storedUser) throw new Error("Unable to load your profile.");
        }

        try {
          const result = await apiRequest<{ data: WatchItem[] }>("/watch/history");
          setHistory(Array.isArray(result.data) ? result.data : []);
        } catch {
          setHistory([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [router]);

  function logout() {
    localStorage.removeItem("streamsphere_token");
    localStorage.removeItem("streamsphere_user");
    router.push("/");
  }

  if (loading) {
    return <div className="page-container">Loading your profile...</div>;
  }

  return (
    <div className="page-container">
      <span className="eyebrow">YOUR ACCOUNT</span>
      <h1 style={{ fontSize: 38, marginTop: 10 }}>My Profile</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="form-card" style={{ margin: "30px 0", width: "100%" }}>
        <UserCircle size={55} color="#a78bfa" />

        <h2 style={{ marginTop: 15 }}>{user?.name || "StreamSphere User"}</h2>
        <p className="muted">{user?.email || "Email not available"}</p>
        <p className="muted">Account role: {user?.role || "Viewer"}</p>

        <button className="secondary-button" onClick={logout}>
          <LogOut size={17} /> Sign out
        </button>
      </div>

      <div className="section-heading">
        <h2>Account Services</h2>
      </div>

      <div className="content-grid">
        <Link href="/subscription" className="content-card">
          <div className="content-info">
            <CreditCard size={35} color="#a78bfa" />
            <h3 style={{ marginTop: 15 }}>My Subscription</h3>
            <p>Manage your entertainment plan.</p>
          </div>
        </Link>

        <Link href="/playlists" className="content-card">
          <div className="content-info">
            <History size={35} color="#a78bfa" />
            <h3 style={{ marginTop: 15 }}>My Playlists</h3>
            <p>Explore your saved collections.</p>
          </div>
        </Link>
      </div>

      <div className="section-heading">
        <h2>Watch History</h2>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          Your watch history will appear here when available.
        </div>
      ) : (
        <div className="content-grid">
          {history.map((item, index) => (
            <div className="content-card" key={item.id || index}>
              <div className="content-info">
                <h3>{item.content_title || item.title || "Watched content"}</h3>
                <p>
                  {item.updated_at
                    ? new Date(item.updated_at).toLocaleDateString()
                    : "Watch history"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
