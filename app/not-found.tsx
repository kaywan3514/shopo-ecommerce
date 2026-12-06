import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-[100px] md:text-[150px] font-black leading-none text-black/5">
        404
      </h1>
      <h2 className="text-2xl md:text-4xl font-black uppercase mb-4 -mt-8">
        Page Not Found
      </h2>
      <p className="text-gray-500 mb-8 max-w-md text-sm md:text-base">
        Sorry, the page you are looking for doesn't exist or has been moved.
        Let's get you back to shopping!
      </p>
      <Link
        href="/"
        className="bg-black text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition flex items-center gap-2"
      >
        <ArrowLeft size={20} /> Back to Home
      </Link>
    </div>
  );
}
