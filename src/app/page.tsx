import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { defaultCourses, defaultFaculty } from "@/lib/default-data";
import dbConnect from "@/lib/mongodb";
import { ensureSeedData } from "@/lib/seed";
import Course from "@/models/Course";
import Faculty from "@/models/Faculty";

export const dynamic = "force-dynamic";

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const whatsappJoin = `https://wa.me/${whatsapp}?text=Hi%20I%20want%20to%20know%20about%20Artifex%20courses`;

export default async function Home() {
  let courses = defaultCourses;
  let faculty = defaultFaculty;

  try {
    await dbConnect();
    await ensureSeedData();
    const [dbCourses, dbFaculty] = await Promise.all([Course.find().lean(), Faculty.find().lean()]);
    courses = dbCourses;
    faculty = dbFaculty;
  } catch {
    // Fallback allows homepage to render when local DB is unavailable.
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#3b82f6_0%,_transparent_45%),radial-gradient(circle_at_top_right,_#8b5cf6_0%,_transparent_50%)] opacity-40" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-slate-200">
                Upgrade Your Learning Experience
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Artifex: Learn Smarter, Build Faster</h1>
              <p className="mt-5 max-w-xl text-slate-300">
                A modern EdTech platform with live classes, practical notes, and real-world outcomes. No payment maze, just join and learn.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500">
                  Student Login
                </Link>
                <a
                  href={whatsapp ? whatsappJoin : "#courses"}
                  target={whatsapp ? "_blank" : undefined}
                  rel="noreferrer"
                  className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium hover:bg-white/20"
                >
                  Join Course
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <Image
                src="/assets/artifex-logo.png"
                alt="Artifex"
                width={720}
                height={500}
                className="h-[280px] w-full rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section id="courses" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold">Courses</h2>
            <p className="mt-2 text-slate-300">Explore skill-focused programs designed for outcomes.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <article
                key={"_id" in course ? String(course._id) : `${course.title}-${index}`}
                className="rounded-2xl border border-white/15 bg-slate-900/80 p-4 shadow-lg shadow-blue-900/20"
              >
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  width={500}
                  height={320}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <h3 className="mt-4 text-lg font-semibold">{course.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{course.description}</p>
                <div className="mt-4 flex gap-2 text-xs text-slate-400">
                  <span>{course.level}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Link href="/login" className="rounded-lg bg-blue-600 px-3 py-2 text-center text-sm hover:bg-blue-500">
                    Join Course
                  </Link>
                  <a
                    href={course.classLink}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/20 px-3 py-2 text-center text-sm hover:bg-white/10"
                  >
                    Join Class
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faculty" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold">Faculty</h2>
            <p className="mt-2 text-slate-300">Mentors from industry and academia.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((member, index) => (
              <article
                key={"_id" in member ? String(member._id) : `${member.name}-${index}`}
                className="rounded-2xl border border-white/15 bg-slate-900/80 p-4"
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  width={360}
                  height={320}
                  className="h-52 w-full rounded-xl object-cover"
                />
                <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-slate-300">{member.subject}</p>
                <p className="mt-2 text-xs text-slate-400">Experience: {member.experience}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
