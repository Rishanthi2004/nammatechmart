"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";

const ROUTE_DIRECTION_ORDER: Record<string, number> = {
  "/": 0,
  "/offers": 1,
  "/products": 2,
  "/laptops": 3,
  "/desktops": 4,
  "/gaming-pcs": 5,
  "/accessories": 6,
  "/contact": 7,
};

export function PageTransitionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";

  const slideOffset = useMemo(() => {
    if (pathname in ROUTE_DIRECTION_ORDER) {
      return ROUTE_DIRECTION_ORDER[pathname] % 2 === 0 ? -32 : 32;
    }
    const hash = pathname
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return hash % 2 === 0 ? -32 : 32;
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={{ opacity: 0.85, x: slideOffset }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

