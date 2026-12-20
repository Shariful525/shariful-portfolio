import type Lenis from "lenis";

/**
 * The page's Lenis instance, shared so other client code (the mobile menu,
 * hash landing) can pause it or scroll through it. Null when smooth scrolling
 * is off (reduced motion) or before it mounts.
 */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;
