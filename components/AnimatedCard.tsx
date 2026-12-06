// ! کامپوننت انیمیشن برای کارت محصولات :
"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function AnimatedCard({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------
// "use client";
// import { motion } from "framer-motion";
// import { ReactNode } from "react";

// export default function AnimatedCard({
//   children,
//   index,
// }: {
//   children: ReactNode;
//   index: number;
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }} // تاخیر پلکانی برای هر کارت
//       whileHover={{ y: -5 }} // افکت بالا اومدن نرم موقع هاور
//     >
//       {children}
//     </motion.div>
//   );
// }
