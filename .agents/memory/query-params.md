---
name: Query param serialization
description: How queryClient.ts buildQueryUrl() converts TanStack Query queryKeys into URL query params for the backend
---

The default query function uses buildQueryUrl() to serialize extra queryKey elements:
- Object element → Object.entries → append each key/value as ?key=value
- String element → append as ?sort=value  
- Array element → append as ?ids=el1,el2,el3
- null/undefined/empty string values are skipped

**Why:** TanStack Query v5's default fetcher just joins queryKey with "/" which doesn't work for filter params. The custom serializer is required for all parameterized API calls.

**How to apply:** Always use object params in queryKey for filters: `queryKey: ["/api/cars", { make: "BMW", fuelType: "Diesel" }]`. For sort: `{ sort: "price-asc" }` merged into the filters object. For compare IDs: use `{ ids: compareIds.join(",") }`.
