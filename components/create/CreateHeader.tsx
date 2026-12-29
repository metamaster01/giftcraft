import Link from "next/link";
import { LogoMark } from "@/components/landing/art";
import { BRAND } from "@/lib/site";

/** Slim header used on every page of the create flow. */
export function CreateHeader({ right }: { right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold" aria-label={`${BRAND.name} home`}>
          <LogoMark className="size-9" />
          {BRAND.name}
        </Link>
        <div className="flex items-center gap-3">{right}</div>
      </div>
    </header>
  );
}
