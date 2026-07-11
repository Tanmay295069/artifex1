"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

type Course = {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  notesUrl: string;
  classLink: string;
  level: string;
  duration: string;
};

type Faculty = {
  _id: string;
  name: string;
  subject: string;
  experience: string;
  image: string;
};

type Student = {
  _id: string;
  name: string;
  phone?: string;
  enrolledCourses: number;
};

const emptyCourse = {
  title: "",
  description: "",
  thumbnail: "",
  videoUrl: "",
  notesUrl: "",
  classLink: "",
  level: "",
  duration: "",
};

const emptyFaculty = {
  name: "",
  subject: "",
  experience: "",
  image: "",
};

export default function AdminDashboard() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [facultyForm, setFacultyForm] = useState(emptyFaculty);
  const [loading, setLoading] = useState(false);

  async function fetchAll() {
    const [c, f, s] = await Promise.all([
      fetch("/api/courses").then((r) => r.json()),
      fetch("/api/faculty").then((r) => r.json()),
      fetch("/api/students").then((r) => r.json()),
    ]);

    setCourses(c.courses || []);
    setFaculty(f.faculty || []);
    setStudents(s.students || []);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchAll();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  async function createCourse(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(courseForm),
    });

    setCourseForm(emptyCourse);
    await fetchAll();
    setLoading(false);
  }

  async function createFaculty(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/faculty", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(facultyForm),
    });

    setFacultyForm(emptyFaculty);
    await fetchAll();
    setLoading(false);
  }

  async function deleteCourse(id: string) {
    await fetch(`/api/courses/${id}`, { method: "DELETE" });
    await fetchAll();
  }

  async function editCourse(course: Course) {
    const title = window.prompt("Update course title", course.title);
    if (!title) return;

    await fetch(`/api/courses/${course._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...course, title }),
    });
    await fetchAll();
  }

  async function deleteFaculty(id: string) {
    await fetch(`/api/faculty/${id}`, { method: "DELETE" });
    await fetchAll();
  }

  async function editFaculty(item: Faculty) {
    const name = window.prompt("Update faculty name", item.name);
    if (!name) return;

    await fetch(`/api/faculty/${item._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...item, name }),
    });
    await fetchAll();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  async function deleteStudent(id: string) {
    await fetch(`/api/students/${id}`, { method: "DELETE" });
    await fetchAll();
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-[#1e293b] p-5">
          <div className="flex items-center gap-3">
            <Logo size={36} withText={false} />
            <div>
              <h1 className="text-2xl font-semibold">Admin Panel</h1>
              <p className="text-sm text-slate-300">Manage courses, media links, faculty, and students.</p>
            </div>
          </div>
          <button onClick={logout} className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10">
            Logout
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <form onSubmit={createCourse} className="rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <h2 className="text-lg font-semibold">Add Course</h2>
            <div className="mt-4 grid gap-3">
              {Object.keys(emptyCourse).map((key) => (
                <input
                  key={key}
                  placeholder={key}
                  value={courseForm[key as keyof typeof emptyCourse]}
                  onChange={(e) => setCourseForm((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="rounded-xl border border-white/15 bg-slate-800 px-3 py-2 text-sm outline-none focus:border-blue-400"
                  required
                />
              ))}
              <button
                disabled={loading}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500 disabled:opacity-70"
              >
                {loading ? "Saving..." : "Create Course"}
              </button>
            </div>
          </form>

          <form onSubmit={createFaculty} className="rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <h2 className="text-lg font-semibold">Add Faculty</h2>
            <div className="mt-4 grid gap-3">
              {Object.keys(emptyFaculty).map((key) => (
                <input
                  key={key}
                  placeholder={key}
                  value={facultyForm[key as keyof typeof emptyFaculty]}
                  onChange={(e) => setFacultyForm((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="rounded-xl border border-white/15 bg-slate-800 px-3 py-2 text-sm outline-none focus:border-purple-400"
                  required
                />
              ))}
              <button
                disabled={loading}
                className="rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium hover:bg-purple-500 disabled:opacity-70"
              >
                {loading ? "Saving..." : "Create Faculty"}
              </button>
            </div>
          </form>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <h2 className="text-lg font-semibold">Courses</h2>
            <div className="mt-4 space-y-3">
              {courses.map((course) => (
                <div key={course._id} className="rounded-xl border border-white/10 bg-slate-800/70 p-3">
                  <p className="font-medium">{course.title}</p>
                  <p className="text-xs text-slate-300">{course.level} • {course.duration}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => editCourse(course)}
                      className="rounded-lg border border-blue-300/30 px-3 py-1 text-xs text-blue-100 hover:bg-blue-500/10"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCourse(course._id)}
                      className="rounded-lg border border-rose-400/30 px-3 py-1 text-xs text-rose-200 hover:bg-rose-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1e293b] p-5">
            <h2 className="text-lg font-semibold">Faculty</h2>
            <div className="mt-4 space-y-3">
              {faculty.map((item) => (
                <div key={item._id} className="rounded-xl border border-white/10 bg-slate-800/70 p-3">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-slate-300">{item.subject} • {item.experience}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => editFaculty(item)}
                      className="rounded-lg border border-blue-300/30 px-3 py-1 text-xs text-blue-100 hover:bg-blue-500/10"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteFaculty(item._id)}
                      className="rounded-lg border border-rose-400/30 px-3 py-1 text-xs text-rose-200 hover:bg-rose-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-white/10 bg-[#1e293b] p-5">
          <h2 className="text-lg font-semibold">Students</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-300">
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Phone</th>
                  <th className="px-3 py-2">Enrolled Courses</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id} className="border-t border-white/10">
                    <td className="px-3 py-2">{student.name}</td>
                    <td className="px-3 py-2">{student.phone || "-"}</td>
                    <td className="px-3 py-2">{student.enrolledCourses}</td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => deleteStudent(student._id)}
                        className="rounded-lg border border-rose-400/30 px-2 py-1 text-xs text-rose-200 hover:bg-rose-500/10"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
