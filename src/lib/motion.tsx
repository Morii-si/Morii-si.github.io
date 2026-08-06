import React from "react";

type MotionProps = Record<string, unknown> & { children?: React.ReactNode; className?: string };
const motionOnly = new Set(["initial", "animate", "exit", "transition", "whileInView", "whileHover", "whileTap", "viewport", "layout", "variants"]);

function component(tag: string) {
  return React.forwardRef<HTMLElement, MotionProps>(function MotionElement(props, ref) {
    const clean: Record<string, unknown> = {};
    Object.entries(props).forEach(([key, value]) => { if (!motionOnly.has(key)) clean[key] = value; });
    return React.createElement(tag, { ...clean, ref });
  });
}

export const motion = new Proxy({} as Record<string, ReturnType<typeof component>>, {
  get(target, property: string) {
    if (!target[property]) target[property] = component(property);
    return target[property];
  },
});

export function AnimatePresence({ children }: { children?: React.ReactNode; mode?: string }) {
  return <>{children}</>;
}
