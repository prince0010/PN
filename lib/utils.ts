export { cn } from "cn"

// Sidebar row style. Lives here, not in the "use client" rail-nav: a server component importing a plain value
// from a client module gets a client reference instead of the string, and the row loses its classes.
export const treeRow =
  "mx-3 flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
