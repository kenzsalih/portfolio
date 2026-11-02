"use client";

import { motion, useReducedMotion } from "framer-motion";

import { motionVariants } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export function CaseStudyReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  return <motion.div initial={prefersReducedMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={motionVariants.fadeUp} className={cn(className)}>{children}</motion.div>;
}
