import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  size?: number;
  withText?: boolean;
}

export default function Logo({ size = 44, withText = true }: LogoProps) {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <Image
        src="/assets/artifex-logo.png"
        alt="Artifex logo"
        width={size}
        height={size}
        className="rounded-xl object-cover"
        priority
      />
      {withText ? (
        <span className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">Artifex</span>
      ) : null}
    </Link>
  );
}
