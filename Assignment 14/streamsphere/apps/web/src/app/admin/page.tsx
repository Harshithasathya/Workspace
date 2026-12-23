
"use client";

import { useEffect, useState } from "react";
import { apiRequest, Content } from "@/lib/api";
import { Plus, Film, Upload } from "lucide-react";

interface ContentForm {
  title: string;
  description: string;
  category: string;
  release_year: string;
  status: string;
}

const initialForm: ContentForm = {
  title: "",
  description: "",
  category: "Movies",
  release_year: "",
  status: "draft",
};

export default function AdminPage() {
  const [content, setContent] = useState<Content[]>([]);
  const [form, setForm] = useState<ContentForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadContent() {
    try {
      const result = await apiRequest<{ data: Content[] }>("/content");
      setContent(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load content.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContent();
  }, []);

  function updateField(field: keyof ContentForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function createContent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      await apiRequest("/admin/content", {
        method: "POST",
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          category: form.category,
          release_year: form.release_year
            ? Number(form.release_year)
            : null,
          status: form.status,
        }),
      });

      setForm(initialForm);
      setMessage("Content created successfully.");
      await loadContent();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Content creation failed.");
    } finally {
      setSaving(false);
    }
  }

  async function publishContent(id: number) {
    setError("");
    setMessage("");

    try {
      await apiRequest(`/admin/content/${id}/publish`, {
        method: "PATCH",
      });

      setMessage("Content published successfully.");
      await loadContent();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Publishing failed.");
    }
  }

  return (
    <div className="page-container">
      <span className="eyebrow">CONTENT MANAGEMENT</span>
      <h1 style={{ fontSize: 38, marginTop: 10 }}>Admin Studio</h1>
      <p className="muted">Manage your StreamSphere content library.</p>

      <div className="form-card" style={{ margin: "30px 0", width: "100%" }}>
        <h2>
          <Plus size={20} style={{ display: "inline" }} /> Add New Content
        </h2>

        <form onSubmit={createContent}>
          <div className="form-group">
            <label>Title</label>
            <input
              className="form-input"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="Enter content title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              className="form-textarea"
              rows={4}
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="Describe this content"
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
            >
              <option value="Movies">Movies</option>
              <option value="Series">Series</option>
              <option value="Documentary">Documentary</option>
              <option value="Animation">Animation</option>
            </select>
          </div>

          <div className="form-group">
            <label>Release Year</label>
            <input
              className="form-input"
              type="number"
              min="1900"
              max="2100"
              value={form.release_year}
              onChange={(event) => updateField("release_year", event.target.value)}
              placeholder="2026"
            />
          </div>

          <button className="primary-button" type="submit" disabled={saving}>
            <Upload size={17} />
            {saving ? "Saving..." : "Create Content"}
          </button>
        </form>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="section-heading">
        <h2>Published Content Catalog</h2>
      </div>

      {loading ? (
        <div className="empty-state">Loading content...</div>
      ) : content.length === 0 ? (
        <div className="empty-state">No published content available.</div>
      ) : (
        <div className="content-grid">
          {content.map((item) => (
            <div className="content-card" key={item.id}>
              <div
                style={{
                  height: 110,
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg,#30205c,#182b48)",
                }}
              >
                <Film size={40} color="#c4b5fd" />
              </div>

              <div className="content-info">
                <h3>{item.title}</h3>
                <p>{item.category || "Entertainment"}</p>
                <p>Status: {item.status || "Published"}</p>

                {item.status !== "published" && (
                  <button
                    className="primary-button"
                    onClick={() => publishContent(item.id)}
                  >
                    Publish
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
