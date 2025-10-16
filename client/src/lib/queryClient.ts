import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

function buildQueryUrl(queryKey: unknown[]): string {
  if (queryKey.length === 0) return "";
  
  const baseUrl = String(queryKey[0]);
  
  // If there's only the base URL, return it
  if (queryKey.length === 1) {
    return baseUrl;
  }
  
  // Build query parameters from additional queryKey elements
  const params = new URLSearchParams();
  
  for (let i = 1; i < queryKey.length; i++) {
    const param = queryKey[i];
    
    // Skip null/undefined
    if (param === null || param === undefined) continue;
    
    // Handle objects (filters)
    if (typeof param === "object" && !Array.isArray(param)) {
      Object.entries(param).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          params.append(key, String(value));
        }
      });
    }
    // Handle strings (sort options)
    else if (typeof param === "string") {
      params.append("sort", param);
    }
    // Handle arrays (IDs for comparison)
    else if (Array.isArray(param)) {
      if (param.length > 0) {
        params.append("ids", param.join(","));
      }
    }
  }
  
  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const url = buildQueryUrl(queryKey);
    
    const res = await fetch(url, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
