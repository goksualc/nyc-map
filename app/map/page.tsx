import type { Metadata } from "next";
import { Suspense } from "react";
import MapExperience from "@/components/map/MapExperience";

export const metadata: Metadata = {
  title: "Explore the Map — Where NYC",
};

export default function MapPage() {
  return (
    <Suspense fallback={null}>
      <MapExperience />
    </Suspense>
  );
}
