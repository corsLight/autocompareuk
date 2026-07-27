---
name: Compare context
description: CompareProvider pattern for persistent car comparison list using localStorage
---

- CompareProvider wraps the entire app in App.tsx (inside QueryClientProvider + ThemeProvider + TooltipProvider, wrapping Navbar+Router)
- localStorage key: "car-compare-list", JSON array of car ID strings
- Max 4 cars enforced in addToCompare with toast notification
- useCompare() throws "must be used within CompareProvider" if called outside — so if this error appears, check App.tsx wrapping order
- Navbar shows a Badge counter on Compare nav item when compareIds.length > 0

**Why:** The original compare was broken — state didn't persist between pages, URL-param approach lost state on navigation. localStorage context pattern solved persistence cleanly.
