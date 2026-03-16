"use client";

import dynamic from "next/dynamic";

const DynamicMapPreview = dynamic(() => import("@/components/MapPreview").then((mod) => mod.MapPreview), {
  ssr: false,
  loading: () => (
    <section className="container-mobile py-6 sm:py-10">
      <div className="h-56 animate-pulse rounded-2xl bg-emerald-100" />
    </section>
  ),
});

export function MapPreviewClient() {
  return <DynamicMapPreview />;
}
