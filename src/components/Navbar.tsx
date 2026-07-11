import Link from "next/link";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import Logo from "@/components/Logo";

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com";
const youtubeUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          <Link href="#courses" className="hover:text-white">
            Courses
          </Link>
          <Link href="#faculty" className="hover:text-white">
            Faculty
          </Link>
          <Link href="/login" className="hover:text-white">
            Student Login
          </Link>
          <Link href="/admin/login" className="hover:text-white">
            Admin
          </Link>
        </nav>
        <div className="flex items-center gap-3 text-slate-300">
          <a aria-label="Instagram" href={instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
            <FaInstagram size={18} />
          </a>
          <a aria-label="YouTube" href={youtubeUrl} target="_blank" rel="noreferrer" className="hover:text-white">
            <FaYoutube size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
