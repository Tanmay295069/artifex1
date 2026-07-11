import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Logo size={40} />
        <p className="text-center text-sm text-slate-400">Upgrade Your Learning Experience</p>
      </div>
    </footer>
  );
}
