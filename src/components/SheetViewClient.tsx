"use client";

import dynamic from "next/dynamic";

const SheetView = dynamic(
  () => import("@/components/SheetView").then((m) => m.SheetView),
  { ssr: false }
);

export function SheetViewClient() {
  return <SheetView />;
}
