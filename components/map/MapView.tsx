"use client";

import { useCallback, useMemo, useRef } from "react";
import MapGL, { Marker, NavigationControl, MapRef } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Neighborhood, NeighborhoodMatch } from "@/lib/types";

const NYC_VIEW = {
  longitude: -73.945,
  latitude: 40.74,
  zoom: 10.9,
};

const MAP_STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

interface Props {
  neighborhoods: Neighborhood[];
  matches: NeighborhoodMatch[] | null;
  selectedSlug: string | null;
  initialFocusSlug?: string | null;
  onSelect: (slug: string) => void;
  filteredOutSlugs: Set<string>;
}

export default function MapView({
  neighborhoods,
  matches,
  selectedSlug,
  initialFocusSlug,
  onSelect,
  filteredOutSlugs,
}: Props) {
  const mapRef = useRef<MapRef | null>(null);

  const bounds = useMemo(() => {
    const lngs = neighborhoods.map((n) => n.coordinates[0]);
    const lats = neighborhoods.map((n) => n.coordinates[1]);
    return [
      [Math.min(...lngs), Math.min(...lats)],
      [Math.max(...lngs), Math.max(...lats)],
    ] as [[number, number], [number, number]];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoad = useCallback(() => {
    const focus = initialFocusSlug
      ? neighborhoods.find((n) => n.slug === initialFocusSlug)
      : null;
    if (focus) {
      mapRef.current?.jumpTo({ center: focus.coordinates, zoom: 13.6 });
    } else {
      mapRef.current?.fitBounds(bounds, {
        padding: { top: 90, bottom: 90, left: 90, right: 90 },
        duration: 0,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function flyTo(n: Neighborhood) {
    mapRef.current?.flyTo({
      center: n.coordinates,
      zoom: 13.6,
      duration: 900,
      essential: true,
    });
  }

  function handleSelect(n: Neighborhood) {
    onSelect(n.slug);
    flyTo(n);
  }

  const rankBySlug = new Map<string, number>();
  if (matches) {
    matches.forEach((m, i) => rankBySlug.set(m.neighborhood.slug, i));
  }

  return (
    <div className="relative h-full w-full">
      <MapGL
        ref={mapRef}
        initialViewState={NYC_VIEW}
        mapStyle={MAP_STYLE}
        onLoad={handleLoad}
        style={{ width: "100%", height: "100%", filter: "sepia(6%) saturate(90%)" }}
        attributionControl={{ compact: true }}
      >
        <NavigationControl position="bottom-right" showCompass={false} />

        {neighborhoods.map((n) => {
          const rank = rankBySlug.get(n.slug);
          const match = matches?.[rank ?? -1];
          const isSelected = selectedSlug === n.slug;
          const isTop = rank === 0;
          const isTopFive = rank !== undefined && rank < 5;
          const isFilteredOut = filteredOutSlugs.has(n.slug);

          let size = 12;
          if (isTop) size = 22;
          else if (isTopFive) size = 16;

          if (isSelected) size = Math.max(size, 24);

          return (
            <Marker
              key={n.slug}
              longitude={n.coordinates[0]}
              latitude={n.coordinates[1]}
              anchor="center"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                handleSelect(n);
              }}
            >
              <button
                aria-label={n.name}
                className="group relative flex cursor-pointer flex-col items-center"
                style={{ opacity: isFilteredOut ? 0.25 : 1 }}
              >
                {(isSelected || isTop) && (
                  <span
                    className={`mb-1 whitespace-nowrap rounded-full border border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide shadow-[1.5px_1.5px_0_0_var(--color-ink)] ${
                      isSelected ? "bg-ink text-paper" : "bg-taxi text-ink"
                    }`}
                  >
                    {n.name}
                    {match ? ` · ${match.score}%` : ""}
                  </span>
                )}
                <span
                  className="block rounded-full border-2 transition-transform group-hover:scale-110"
                  style={{
                    width: size,
                    height: size,
                    background: isSelected
                      ? "var(--color-ink)"
                      : isTop
                      ? "var(--color-taxi)"
                      : isTopFive
                      ? "#fbe7a8"
                      : "var(--color-ink)",
                    borderColor: "var(--color-ink)",
                    opacity: !matches ? 0.75 : isTopFive || isSelected ? 1 : 0.45,
                  }}
                />
              </button>
            </Marker>
          );
        })}
      </MapGL>
    </div>
  );
}
