"use client";

import { useSyncExternalStore } from "react";

type CurrentYearProps = {
  initialYear: number;
};

function subscribeToYearChange(onYearChange: () => void) {
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const timeout = window.setTimeout(
    onYearChange,
    nextYear.getTime() - now.getTime(),
  );

  return () => window.clearTimeout(timeout);
}

export function CurrentYear({ initialYear }: CurrentYearProps) {
  const year = useSyncExternalStore(
    subscribeToYearChange,
    () => new Date().getFullYear(),
    () => initialYear,
  );

  return <time dateTime={String(year)}>{year}</time>;
}
