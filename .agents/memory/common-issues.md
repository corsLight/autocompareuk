---
name: Common issues storage
description: How CommonIssue[] is stored and typed on the Car record
---

CommonIssue type defined in shared/schema.ts:
```ts
type CommonIssue = {
  title: string; description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  repairCost: string; typicalMileage: string;
  frequency: "Rare" | "Occasional" | "Common";
  recommendation: string;
}
```

Stored as `jsonb("common_issues").$type<CommonIssue[]>()` on the cars pgTable.
In MemStorage the Car type includes this as a properly typed array — no join or separate table needed for MVP.

**Why:** Storing as jsonb avoids a separate table and join, keeping the API simple. All car data including issues is returned in a single GET /api/cars/:id response.
