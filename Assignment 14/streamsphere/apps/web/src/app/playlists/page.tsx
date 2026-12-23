
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import Link from "next/link";
import { Plus, Trash2, ListVideo } from "lucide-react";

interface Playlist {
  id: number;
  name: string;
  description?: string;
}

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadPlaylists() {
    try {
      const result = await apiRequest<{ data: Playlist[] }>("/playlists");
      setPlaylists(Array.isArray(result.data) ? result.data : []);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load playlists.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPlaylists();
  }, []);

  async function createPlaylist(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      await apiRequest("/playlists", {
        method: "POST",
        body: JSON.stringify({ name, description }),
      });

      setName("");
      setDescription("");
      await loadPlaylists();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed.");
    }
  }

  async function deletePlaylist(id: number) {
    if (!window.confirm("Delete this playlist?")) return;

    try {
      await apiRequest(`/playlists/${id}`, { method: "DELETE" });
      setPlaylists((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deletion failed.");
    }
  }

  return (
    <div className="page-container">
      <span className="eyebrow">YOUR COLLECTION</span>
      <h1 style={{ fontSize: 38, marginTop: 10 }}>My Playlists</h1>
      <p className="muted">Organize your favourite entertainment.</p>

      <div className="form-card" style={{ margin: "30px 0", width: "100%" }}>
        <h2>Create a playlist</h2>

        <form onSubmit={createPlaylist}>
          <div className="form-group">
            <label>Playlist name</label>
            <input
              className="form-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="My favourites"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              className="form-input"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="A collection of my favourite titles"
            />
          </div>

          <button className="primary-button" type="submit">
            <Plus size={18} /> Create Playlist
          </button>
        </form>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="section-heading">
        <h2>Your Collections</h2>
      </div>

      {loading ? (
        <div className="empty-state">Loading playlists...</div>
      ) : playlists.length === 0 ? (
        <div className="empty-state">
          <ListVideo size={35} style={{ margin: "0 auto 15px" }} />
          <h3>No playlists yet</h3>
          <p>Create your first playlist above.</p>
        </div>
      ) : (
        <div className="content-grid">
          {playlists.map((playlist) => (
            <div className="content-card" key={playlist.id}>
              <div
                style={{
                  height: 130,
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg,#30205c,#182b48)",
                }}
              >
                <ListVideo size={48} color="#c4b5fd" />
              </div>

              <div className="content-info">
                <h3>{playlist.name}</h3>
                <p>{playlist.description || "Your personal collection"}</p>

                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Link
                    href={`/playlists/${playlist.id}`}
                    className="muted"
                  >
                    View playlist →
                  </Link>

                  <button
                    onClick={() => deletePlaylist(playlist.id)}
                    className="nav-icon"
                    aria-label="Delete playlist"
                  >
                    <Trash2 size={18} color="#f87171" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
