import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { isDesktopPointer, prefersReducedMotion } from "@/animations/transitions";

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
}

/**
 * Restrained pointer-driven 3D tilt with a subtle cursor glare overlay. Disabled entirely
 * for touch devices and reduced-motion users.
 */
export function Tilt({ children, className, max = 5 }: TiltProps) {
  const enabled = useRef(typeof window !== "undefined" && isDesktopPointer() && !prefersReducedMotion());
  const glareRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 140, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 140, damping: 20 });

  if (!enabled.current) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`group/tilt relative ${className ?? ""}`}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const xNorm = (event.clientX - rect.left) / rect.width;
        const yNorm = (event.clientY - rect.top) / rect.height;
        px.set(xNorm - 0.5);
        py.set(yNorm - 0.5);
        if (glareRef.current) {
          glareRef.current.style.setProperty("--gx", `${(xNorm * 100).toFixed(1)}%`);
          glareRef.current.style.setProperty("--gy", `${(yNorm * 100).toFixed(1)}%`);
        }
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      {children}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{
          background:
            "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(245, 243, 239, 0.085), transparent 52%)",
        }}
      />
    </motion.div>
  );
}
