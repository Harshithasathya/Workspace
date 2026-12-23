
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Play, Search, Film, Sparkles } from "lucide-react";
import { apiRequest, Content } from "@/lib/api";

const categories = ["All", "Movies", "Series", "Documentary", "Animation"];

export default function HomePage() {
  const [content, setContent] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    async function loadContent() {
      try {
        const result = await apiRequest<{ data: Content[] }>("/content");
        setContent(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load content."
        );
      } finally {
        setLoading(false);
      }
    }

    loadContent();
  }, []);

  const filteredContent = useMemo(() => {
    return content.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        (item.description || "").toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        (item.category || "").toLowerCase() === category.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [content, search, category]);

  const featured = content[0];

  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={14} /> YOUR ENTERTAINMENT DESTINATION
          </span>

          <h1>Stories worth staying in for.</h1>

          <p>
            Explore movies, series and documentaries. Discover your next
            favourite story with StreamSphere.
          </p>

          {featured ? (
            <Link
              href={`/content/${featured.id}`}
              className="primary-button"
            >
              <Play size={18} fill="currentColor" />
              Explore Featured
            </Link>
          ) : (
            <Link href="#catalog" className="primary-button">
              <Film size={18} />
              Explore Library
            </Link>
          )}
        </div>
      </section>

      <section id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DISCOVER SOMETHING NEW</span>
            <h2>Explore the Library</h2>
          </div>
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? "category-chip active"
                  : "category-chip"
              }
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ position: "relative", marginBottom: 25 }}>
          <Search
            size={19}
            style={{
              position: "absolute",
              left: 14,
              top: 14,
              color: "#9ba3b7",
            }}
          />
          <input
            className="search-input"
            style={{ paddingLeft: 43 }}
            placeholder="Search movies, series and more..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading ? (
          <div className="empty-state">Loading your entertainment library...</div>
        ) : error ? (
          <div className="empty-state">
            <p>Unable to connect to the content service.</p>
            <p className="muted">{error}</p>
            <p>Make sure your backend server is running on port 5014.</p>
          </div>
        ) : filteredContent.length === 0 ? (
          <div className="empty-state">
            <Film size={35} style={{ margin: "0 auto 15px" }} />
            <h3>No content found</h3>
            <p>Try another search or category.</p>
          </div>
        ) : (
          <div className="content-grid">
            {filteredContent.map((item) => (
              <Link
                href={`/content/${item.id}`}
                className="content-card"
                key={item.id}
              >
                {item.thumbnail_url || item.poster_url ? (
                  <img
                    src={item.thumbnail_url || item.poster_url}
                    alt={item.title}
                    className="content-poster"
                  />
                ) : (
                  <div className="content-poster" />
                )}

                <div className="content-info">
                  <h3>{item.title}</h3>
                  <p>{item.category || "Entertainment"}</p>
                  {item.release_year && (
                    <p>{item.release_year}</p>
                  )}
                  <span className="muted">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
