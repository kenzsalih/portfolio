import type { Transition, Variants } from "framer-motion";
import { easing } from "@/constants/design-tokens";

const transition: Transition = { duration: 0.45, ease: easing.outExpo };

export const motionVariants = {
  fadeUp: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition } },
  scaleIn: { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1, transition } },
  reveal: { hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" }, visible: { opacity: 1, clipPath: "inset(0 0 0% 0)", transition } },
  stagger: { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } } },
  page: { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0, transition }, exit: { opacity: 0, y: -8, transition: { duration: 0.2 } } },
} satisfies Record<string, Variants>;

export const hoverLift = { y: -4, transition: { duration: 0.25, ease: easing.outQuart } };
