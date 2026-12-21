
"use client";

import { useEffect, useState } from "react";
import {
  Search, MapPin, CalendarDays, Users, Star,
  Hotel, Plane, Menu, ArrowRight, Loader2
} from "lucide-react";
import api from "@/lib/api";

interface HotelData {
  id: string;
  name: string;
  location: string;
  rating: number;
  price: number;
  roomType: string;
  availableRooms: number;
  description: string;
}

export default function Home() {
  const [hotels, setHotels] = useState<HotelData[]>([]);
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHotels = async (place = "") => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/hotels", {
        params: place ? { location: place } : {},
      });
      setHotels(response.data.hotels);
    } catch {
      setError("Unable to load hotels. Please check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHotels(search.trim());
  };

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm md:px-14">
        <div className="flex items-center gap-2 text-2xl font-bold text-blue-700">
          <Plane size={27} /> TripSphere
        </div>
        <div className="hidden gap-8 font-medium md:flex">
          <a href="#" className="text-blue-700">Explore</a>
          <a href="/bookings" className="hover:text-blue-700">My Bookings</a>
          <a href="/manager" className="hover:text-blue-700">Property Manager</a>
        </div>
        <a href="/bookings" className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white">
          My Trips
        </a>
      </nav>

      <section className="bg-gradient-to-r from-blue-950 via-blue-800 to-cyan-700 px-6 py-20 text-white md:px-14">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-semibold uppercase tracking-[3px] text-cyan-200">
            Discover your next adventure
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Find your perfect stay, wherever life takes you.
          </h1>
          <p className="mt-5 max-w-xl text-blue-100">
            Explore comfortable hotels, compare rooms and plan your next journey with TripSphere.
          </p>

          <form onSubmit={handleSearch} className="mt-10 grid gap-3 rounded-2xl bg-white p-4 text-slate-800 shadow-xl md:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-3 px-3">
              <MapPin className="text-blue-700" />
              <div className="flex-1">
                <label className="text-xs font-bold text-slate-500">DESTINATION</label>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Where do you want to go?"
                  className="w-full bg-transparent py-1 outline-none"
                />
              </div>
            </div>
            <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-4 font-bold text-white hover:bg-blue-800">
              <Search size={19} /> Search Hotels
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-semibold text-blue-700">HANDPICKED FOR YOU</p>
            <h2 className="mt-2 text-3xl font-bold">Popular stays</h2>
            <p className="mt-2 text-slate-500">Find a place that feels like home.</p>
          </div>
          <button onClick={() => { setSearch(""); fetchHotels(); }} className="hidden font-semibold text-blue-700 md:block">
            View all hotels →
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-blue-700" size={35} />
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-6 text-red-700">{error}</div>
        ) : hotels.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            No hotels found. Try another destination.
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <article key={hotel.id} className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100">
                  <Hotel size={65} className="text-blue-400" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                      <Star size={16} fill="currentColor" /> {hotel.rating}
                    </span>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {hotel.availableRooms} rooms available
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold">{hotel.name}</h3>
                  <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin size={15} /> {hotel.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">{hotel.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t pt-5">
                    <div>
                      <p className="text-2xl font-bold text-blue-800">₹{hotel.price.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-slate-500">per night · {hotel.roomType}</p>
                    </div>
                    <a href={`/book?hotelId=${hotel.id}`} className="flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800">
                      Book <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 TripSphere. Your journey starts here.
      </footer>
    </main>
  );
}
