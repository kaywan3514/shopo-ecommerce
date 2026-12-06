"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // اینجا می‌تونیم خطا رو توی سیستم‌های ترک‌کننده (مثل Sentry) ثبت کنیم
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">
        Something went wrong!
      </h2>
      <p className="text-gray-500 mb-8 max-w-md text-sm md:text-base">
        We encountered an unexpected error while trying to load this page. It
        might be a network issue.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="bg-black text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="bg-[#F0F0F0] text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-200 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
