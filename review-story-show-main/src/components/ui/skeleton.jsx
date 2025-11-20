// skeleton.jsx

import { cn } from "../lib/utils"; // Adjusted path

// Removed TypeScript type annotations from function signature
function Skeleton({ className, ...props }) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };