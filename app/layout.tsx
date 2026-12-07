import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import NextTopLoader from "nextjs-toploader";
import { ThemeProvider } from "@/components/ThemeProvider";
import MiniCart from "@/components/MiniCart";
import { Hydration } from "@/components/Hydration";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SHOP.CO",
  description: "Find clothes that matches your style",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 👇 suppressHydrationWarning حتما باید باشه تا تم بدون پرش لود بشه
    <html lang="en" suppressHydrationWarning>
      {/* <head>
      <script
        dangerouslySetInnerHTML={{
          __html: "window.name = window.name || function(f){return f};var name = window.__name;",
        }}
      />
      </head> */}
      <body
        className={`${inter.className} bg-white dark:bg-[#0A0A0A] text-black dark:text-white antialiased overflow-x-hidden transition-colors duration-300`}
      >
        <Hydration />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextTopLoader color="#FF3333" showSpinner={false} />
          <Header />
          <MiniCart />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#000",
                color: "#fff",
                borderRadius: "10px",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

// * ------------------------------------------------------------------------------------
// import type { Metadata, Viewport } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { Toaster } from "react-hot-toast";
// import NextTopLoader from "nextjs-toploader";
// import { ThemeProvider } from "@/components/ThemeProvider"; // 👈 ایمپورت
// import MiniCart from "@/components/MiniCart"; // 👈 ایمپورت MiniCart

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "SHOP.CO",
//   description: "Find clothes that matches your style",
// };
// export const viewport: Viewport = {
//   themeColor: "#000000",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       {/* //! اضافه کردن تگ های PWA  : به لیوت : */}
//       {/* //* این تگ ها به گوشی میگن که این سایت قابلیت نصب به عنوان اپ رو داره : */}
//       <head>
//         <link rel="manifest" href="/manifest.webmanifest" />
//         <link rel="apple-touch-icon" href="/icon-192x192.png" />
//         <meta name="apple-mobile-web-app-capable" content="yes" />
//         <meta
//           name="apple-mobile-web-app-status-bar-style"
//           content="black-translucent"
//         />
//       </head>

//       {/* 👈 suppressHydrationWarning برای جلوگیری از ارور تم   : حالت تاریک بدون پرش کار بکنه :: */}
//       <body
//         className={`${inter.className} bg-white dark:bg-[#0A0A0A] text-black dark:text-white antialiased overflow-x-hidden transition-colors duration-300`}
//       >
//         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
//           <NextTopLoader color="#FF3333" showSpinner={false} />

//           <Header />
//           <MiniCart />

//           <main className="min-h-screen">{children}</main>

//           <Footer />

//           <Toaster
//             position="bottom-right"
//             toastOptions={{
//               style: {
//                 background: "#000",
//                 color: "#fff",
//                 borderRadius: "10px",
//               },
//             }}
//           />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

// ------------------------------------------------------
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { Toaster } from "react-hot-toast";
// import NextTopLoader from "nextjs-toploader"; // 👈 ایمپورت پکیج جدید
// import MiniCart from "@/components/MiniCart"; // 👈
// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "SHOP.CO",
//   description: "Find clothes that matches your style",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body
//         className={`${inter.className} bg-white text-black antialiased overflow-x-hidden`}
//       >
//         {/* 👇 نوار لودینگ بالای صفحه */}
//         <NextTopLoader
//           color="#000000" // رنگ مشکی برای هماهنگی با برند
//           initialPosition={0.08}
//           crawlSpeed={200}
//           height={3}
//           crawl={true}
//           showSpinner={false} // اسپینر پیش‌فرض رو خاموش میکنیم چون خودمون اسپینر شیک داریم
//           easing="ease"
//           speed={200}
//           shadow="0 0 10px #000,0 0 5px #000"
//         />

//         <Header />
//         <MiniCart />
//         <main className="min-h-screen">{children}</main>
//         <Footer />

//         <Toaster
//           position="bottom-right"
//           toastOptions={{
//             style: { background: "#000", color: "#fff", borderRadius: "10px" },
//           }}
//         />
//       </body>
//     </html>
//   );
// }

// ----------------------------------------------

// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { Toaster } from "react-hot-toast"; // 👈 ایمپورت

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "SHOP.CO",
//   description: "Find clothes that matches your style",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body
//         className={`${inter.className} bg-white text-black antialiased overflow-x-hidden`}
//       >
//         <Header />
//         <main className="min-h-screen">{children}</main>
//         <Footer />

//         {/* 👇 اضافه کردن Toaster */}
//         <Toaster
//           position="bottom-right"
//           toastOptions={{
//             style: {
//               background: "#000",
//               color: "#fff",
//               borderRadius: "10px",
//             },
//           }}
//         />
//       </body>
//     </html>
//   );
// }

// --------------------------------------------------
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Create Next App",
//   description: "Generated by create next app",
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col">{children}</body>
//     </html>
//   );
// }
