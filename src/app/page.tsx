import { Suspense } from "react";
import WeddingRoot from "@/components/wedding/WeddingRoot";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-[#e9ecdd]" />}>
      <WeddingRoot />
    </Suspense>
  );
}
