import { useSyncExternalStore } from "react";

const PREFIX = "#/projects/";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/** The project named in the address, or null on the main page. */
export const useProjectSlug = () => {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  return hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : null;
};

export const projectHref = (slug: string) => PREFIX + slug;
export const HOME_HREF = "#/";
