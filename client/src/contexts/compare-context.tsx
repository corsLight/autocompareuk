import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "car-compare-list";
const MAX_COMPARE = 4;

type CompareContextType = {
  compareIds: string[];
  addToCompare: (id: string, label?: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
  canAddMore: boolean;
};

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
  }, [compareIds]);

  const addToCompare = useCallback((id: string, label?: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= MAX_COMPARE) {
        toast({
          title: "Comparison limit reached",
          description: "Remove a car before adding another (max 4).",
          variant: "destructive",
        });
        return prev;
      }
      toast({
        title: "Added to comparison",
        description: label ? `${label} added.` : "Car added to comparison.",
      });
      return [...prev, id];
    });
  }, [toast]);

  const removeFromCompare = useCallback((id: string) => {
    setCompareIds((prev) => prev.filter((cid) => cid !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const isInCompare = useCallback((id: string) => compareIds.includes(id), [compareIds]);
  const canAddMore = compareIds.length < MAX_COMPARE;

  return (
    <CompareContext.Provider value={{ compareIds, addToCompare, removeFromCompare, clearCompare, isInCompare, canAddMore }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
