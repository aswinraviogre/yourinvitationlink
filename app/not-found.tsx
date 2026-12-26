import Link from "next/link";

export default function NotFound() {
  return (
    <main className="paper-texture flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold tracking-[0.28em] text-[#937240] uppercase">
        404 · Link Not Found
      </p>
      <h1 className="mt-4 font-serif-display text-5xl font-medium text-[#1F1B18] sm:text-6xl">
        This invitation link isn&apos;t active.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B6258]">
        Please double-check the spelling of the link you received, or return to
        YourInvitationLink to explore live showcase websites.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#1F1B18] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#362E28]"
      >
        Back to Home
      </Link>
    </main>
  );
}
