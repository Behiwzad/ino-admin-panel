"use client";

import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

/** true only in the browser, after hydration */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

/** Reads a query param (avoids useSearchParams' Suspense requirement); local edits override it */
export function useQueryParam(key: string, fallback = "") {
  const initial = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).get(key) ?? fallback, () => fallback);
  const [v, setV] = useState<string | null>(null);
  return [v ?? initial, setV as (s: string) => void] as const;
}

/** Local mutable copy of a mock collection, so admin actions visibly change state */
export function useList<T extends { id: string }>(initial: T[]) {
  const [rows, setRows] = useState(initial);
  const patch = (id: string, p: Partial<T>) => setRows((r) => r.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const remove = (id: string) => setRows((r) => r.filter((x) => x.id !== id));
  const add = (item: T) => setRows((r) => [item, ...r]);
  return { rows, setRows, patch, remove, add };
}
