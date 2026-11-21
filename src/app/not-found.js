import Link from "next/link";

export const dynamic = "force-dynamic";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col items-center justify-center p-6 text-center">
      <h2 className="font-serif text-4xl mb-4 text-[#dfc5a6]">Page Not Found</h2>
      <p className="text-[#a89582] mb-6">The page you are looking for does not exist.</p>
      <Link href="/" className="bg-[#dfc5a6] text-[#2c1d14] rounded-full px-6 py-2.5 text-sm font-medium">
        Return Home
      </Link>
    </div>
  );
}
