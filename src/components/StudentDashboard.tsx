"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

type CourseItem = {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  classLink: string;
  notesUrl: string;
  videoUrl: string;
  progress: number;
};

interface StudentDashboardProps {
  studentName: string;
  courses: CourseItem[];
  catalog: CourseItem[];
}

export default function StudentDashboard({ studentName, courses, catalog }: StudentDashboardProps) {
  const router = useRouter();
  const [localCourses, setLocalCourses] = useState(courses);

  async function updateProgress(courseId: string, progress: number) {
    setLocalCourses((prev) => prev.map((course) => (course._id === courseId ? { ...course, progress } : course)));

    await fetch(`/api/progress/${courseId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ progress }),
    });
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  async function joinCourse(courseId: string) {
    const response = await fetch(`/api/courses/${courseId}/join`, { method: "POST" });
    if (response.ok) {
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-64 shrink-0 rounded-3xl border border-white/10 bg-[#1e293b] p-5 lg:block">
          <Logo size={36} withText={false} />
          <h2 className="mt-5 text-lg font-semibold">Student Panel</h2>
          <p className="mt-1 text-xs text-slate-300">{studentName}</p>
          <nav className="mt-6 space-y-2 text-sm text-slate-200">
            <p className="rounded-lg bg-white/10 px-3 py-2">Enrolled Courses</p>
            <button onClick={logout} className="w-full rounded-lg border border-white/20 px-3 py-2 text-left hover:bg-white/10">
              Logout
            </button>
          </nav>
        </aside>

        <main className="flex-1">
          <header className="mb-6 flex items-center justify-between rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <div>
              <h1 className="text-2xl font-semibold">Welcome back, {studentName}</h1>
              <p className="text-sm text-slate-300">Track progress, watch videos, and join your live classes.</p>
            </div>
            <button onClick={logout} className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10 lg:hidden">
              Logout
            </button>
          </header>

          {localCourses.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#1e293b] p-8 text-center text-slate-300">
              No enrolled courses yet. <Link href="/" className="text-blue-300">Explore courses</Link>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {localCourses.map((course) => (
                <article key={course._id} className="rounded-3xl border border-white/10 bg-[#1e293b] p-4">
                  <Image src={course.thumbnail} alt={course.title} width={600} height={340} className="h-44 w-full rounded-xl object-cover" />
                  <h3 className="mt-4 text-lg font-semibold">{course.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{course.description}</p>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={course.progress}
                      onChange={(e) => updateProgress(course._id, Number(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
                    <a href={course.classLink} target="_blank" rel="noreferrer" className="rounded-lg bg-blue-600 px-3 py-2 text-center hover:bg-blue-500">
                      Join Class
                    </a>
                    <a href={course.notesUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3 py-2 text-center hover:bg-white/10">
                      Download Notes
                    </a>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
                    <iframe
                      src={course.videoUrl}
                      title={`${course.title} video`}
                      className="h-48 w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </article>
              ))}
            </div>
          )}

          <section className="mt-6 rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <h2 className="text-lg font-semibold">Available Courses</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {catalog.map((course) => {
                const alreadyJoined = localCourses.some((c) => c._id === course._id);
                return (
                  <div key={course._id} className="rounded-xl border border-white/10 bg-slate-800/70 p-3">
                    <p className="font-medium">{course.title}</p>
                    <p className="mt-1 text-xs text-slate-300">{course.description}</p>
                    <button
                      onClick={() => joinCourse(course._id)}
                      disabled={alreadyJoined}
                      className="mt-3 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium hover:bg-blue-500 disabled:opacity-60"
                    >
                      {alreadyJoined ? "Joined" : "Join Course"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

