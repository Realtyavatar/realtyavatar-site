import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 RealtyAvatar. Premium real estate intelligence for modern agencies.</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="#" className="transition hover:text-slate-900">
            Privacy
          </Link>
          <Link href="#" className="transition hover:text-slate-900">
            Terms
          </Link>
          <Link href="#" className="transition hover:text-slate-900">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
