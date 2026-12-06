export default function Loading() {
  return (
    // پس‌زمینه شیشه‌ای (Backdrop Blur) که کل صفحه رو می‌پوشونه
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/70 backdrop-blur-md">
      {/* اسپینر دوقلو */}
      <div className="relative flex items-center justify-center w-24 h-24 mb-6">
        {/* حلقه خاکستری ثابت (پس‌زمینه) */}
        <div className="absolute w-full h-full border-4 border-gray-100 rounded-full"></div>

        {/* حلقه مشکی در حال چرخش به راست */}
        <div className="absolute w-full h-full border-4 border-black rounded-full border-t-transparent border-l-transparent animate-spin"></div>

        {/* حلقه کوچیک‌تر در حال چرخش به چپ (برای افکت عمق) */}
        <div className="absolute w-3/4 h-3/4 border-4 border-gray-300 rounded-full border-b-transparent border-r-transparent animate-[spin_1.5s_linear_infinite_reverse]"></div>

        {/* لوگوی وسط */}
        <div className="absolute text-xl font-black tracking-tighter text-black">
          S.
        </div>
      </div>

      {/* متن لودینگ */}
      <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 animate-pulse">
        Loading Style
      </h2>
    </div>
  );
}
