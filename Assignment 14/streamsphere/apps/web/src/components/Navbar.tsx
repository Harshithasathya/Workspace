"use client";

import Link from "next/link";
import { Menu, Clapperboard, Search, UserCircle } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <Clapperboard size={27} />
          <span>
            Stream<span className="brand-accent">Sphere</span>
          </span>
        </Link>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/playlists" onClick={() => setMenuOpen(false)}>My Playlists</Link>
          <Link href="/subscription" onClick={() => setMenuOpen(false)}>Plans</Link>
          <Link href="/admin" onClick={() => setMenuOpen(false)}>Studio</Link>
        </nav>

        <div className="nav-actions">
          <Link href="/" aria-label="Search">
            <Search size={20} />
          </Link>
          <Link href="/profile" aria-label="Profile">
            <UserCircle size={22} />
          </Link>
          <Link href="/login" className="login-link">Sign in</Link>

          <button
            className="mobile-menu nav-icon"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}