
"use client";

import { useEffect, useState } from "react";

type Course = {
  id: number;
  title: string;
  instructor: string;
  category: string;
  level: string;
  duration: string;
  price: number;
};

const sampleCourses: Course[] = [
  {
    id: 1,
    title: "Python Programming for Beginners",
    instructor: "John Smith",
    category: "Programming",
    level: "Beginner",
    duration: "6 Weeks",
    price: 999,
  },
  {
    id: 2,
    title: "Artificial Intelligence Fundamentals",
    instructor: "Sarah Wilson",
    category: "Artificial Intelligence",
    level: "Intermediate",
    duration: "8 Weeks",
    price: 1499,
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    instructor: "David Brown",
    category: "Web Development",
    level: "Advanced",
    duration: "10 Weeks",
    price: 1999,
  },
];

export default function Home() {
  const [courses, setCourses] = useState<Course[]>(sampleCourses);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await fetch("http://localhost:5001/api/courses");

        if (!response.ok) {
          throw new Error("Unable to fetch courses");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setCourses(result.data);
          setApiConnected(true);
        }
      } catch (error) {
        console.error("Course API error:", error);
        setApiConnected(false);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    `${course.title} ${course.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700">
            EduSphere
          </h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-indigo-600">Home</a>
            <a href="#courses" className="hover:text-indigo-600">Courses</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
          </nav>

          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg">
            Sign In
          </button>
        </div>
      </header>

      <section id="home" className="bg-indigo-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <p className="text-indigo-300 font-semibold mb-4">
            YOUR LEARNING JOURNEY STARTS HERE
          </p>

          <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
            Learn New Skills. Build Your Future.
          </h2>

          <p className="text-slate-300 mt-6 max-w-2xl text-lg">
            Discover expert-led courses, improve your knowledge,
            and achieve your learning goals with EduSphere.
          </p>

          <a
            href="#courses"
            className="inline-block mt-8 bg-indigo-500 hover:bg-indigo-400 px-7 py-3 rounded-lg font-semibold"
          >
            Explore Courses
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          ["📚", "Expert Courses", "Learn from structured courses."],
          ["🎯", "Track Progress", "Monitor your learning journey."],
          ["🏆", "Earn Certificates", "Celebrate your achievements."],
        ].map(([icon, title, description]) => (
          <div key={title} className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-slate-500 mt-2">{description}</p>
          </div>
        ))}
      </section>

      <section id="courses" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-5 mb-8">
          <div>
            <h2 className="text-3xl font-bold">Explore Our Courses</h2>
            <p className="text-slate-500 mt-2">
              Find the right course for your learning goals.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-3 w-full md:w-80 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-5 text-sm">
          {loading ? (
            <p className="text-slate-500">Loading courses...</p>
          ) : (
            <p className={apiConnected ? "text-green-700" : "text-orange-600"}>
              {apiConnected
                ? "Connected to EduSphere API"
                : "Showing sample courses. API is unavailable."}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="h-40 bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center text-6xl">
                📖
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
                  {course.category}
                </span>

                <h3 className="text-xl font-bold mt-4">
                  {course.title}
                </h3>

                <p className="text-slate-500 mt-2 text-sm">
                  Instructor: {course.instructor}
                </p>

                <div className="flex justify-between text-sm text-slate-500 mt-5">
                  <span>{course.level}</span>
                  <span>{course.duration}</span>
                </div>

                <div className="border-t mt-5 pt-5 flex justify-between items-center">
                  <span className="text-xl font-bold text-indigo-700">
                    ₹{course.price}
                  </span>

                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm">
                    View Course
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="text-center text-slate-500 py-12">
            No courses found.
          </p>
        )}
      </section>

      <section id="about" className="bg-indigo-50 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Grow With EduSphere</h2>
          <p className="text-slate-600 mt-4">
            A learning platform designed to help learners,
            instructors, and educators succeed together.
          </p>
        </div>
      </section>

      <footer className="bg-slate-950 text-white py-8 text-center">
        <h2 className="text-xl font-bold">EduSphere</h2>
        <p className="text-slate-400 mt-2 text-sm">
          Learn. Grow. Achieve.
        </p>
        <p className="text-slate-500 mt-4 text-xs">
          © 2026 EduSphere. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
