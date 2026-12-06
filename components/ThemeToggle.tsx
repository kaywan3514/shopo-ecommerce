"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle Dark Mode"
    >
      {theme === "dark" ? (
        <Sun size={22} className="text-yellow-500 md:w-6 md:h-6" />
      ) : (
        <Moon size={22} className="text-black md:w-6 md:h-6" />
      )}
    </button>
  );
}

// __------------------------------------------------
// // ! کامپوننت  دکمه تغیر تم ::
// "use client";

// import { useTheme } from "next-themes";
// import { Moon, Sun } from "lucide-react";
// import { useEffect, useState } from "react";

// export function ThemeToggle() {
//   const [mounted, setMounted] = useState(false);
//   const { theme, setTheme } = useTheme();

//   // جلوگیری از خطای Hydration در Next.js
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;

//   return (
//     <button
//       onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//       className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//       aria-label="Toggle Dark Mode"
//     >
//       {theme === "dark" ? (
//         <Sun size={22} className="text-yellow-500 md:w-6 md:h-6" />
//       ) : (
//         <Moon size={22} className="text-black md:w-6 md:h-6" />
//       )}
//     </button>
//   );
// }
