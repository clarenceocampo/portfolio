import { cacheLife } from "next/cache";

export async function CurrentYear() {
  "use cache";
  cacheLife("hours");

  const year = new Date().getFullYear();

  return (
    <time
      dateTime={String(year)}
      className="inline-block min-w-[4ch] text-right tabular-nums"
    >
      {year}
    </time>
  );
}
