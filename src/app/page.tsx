import { BackgroundDots } from "@/components/BackgroundDots";
import { MouseTrackingOrbs } from "@/components/MouseTrackingOrbs";
import { SheetViewClient } from "@/components/SheetViewClient";

export default function Home() {
  return (
    <main className="relative min-h-screen pb-12 overflow-x-hidden">
      <MouseTrackingOrbs />
      <BackgroundDots />
      <div className="relative" style={{ zIndex: 1 }}>
        <SheetViewClient />
      </div>
    </main>
  );
}
