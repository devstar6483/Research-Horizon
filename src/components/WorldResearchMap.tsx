import React, { useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { GitBranch, Globe2 } from 'lucide-react';
import {
  ClassificationLevel,
  ConvergenceLink,
  RESEARCH_DOMAINS,
  ResearchItem,
} from '../data/researchData';
import { resolvePinCollisions } from '../utils/clearance';
import {
  CLASSIFICATION_STYLES,
  ClassificationStamp,
  DomainIcon,
} from './ClassificationStamp';

const MAP_WIDTH = 960;
const MAP_HEIGHT = 480;

interface WorldResearchMapProps {
  visibleItems: ResearchItem[];
  totalCatalogCount: number;
  userClearance: ClassificationLevel;
  selectedItemId: string | null;
  selectedCountry: string | 'all';
  convergenceLinks: ConvergenceLink[];
  onSelectItem: (item: ResearchItem) => void;
  onSelectCountry: (country: string | 'all') => void;
}

const domainNameById = Object.fromEntries(
  RESEARCH_DOMAINS.map((d) => [d.id, d.name])
);

export const WorldResearchMap: React.FC<WorldResearchMapProps> = ({
  visibleItems,
  totalCatalogCount,
  userClearance,
  selectedItemId,
  selectedCountry,
  convergenceLinks,
  onSelectItem,
  onSelectCountry,
}) => {
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [showConvergence, setShowConvergence] = useState<boolean>(true);

  const { countries, projection, pathGenerator, graticulePath } = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name: string }>;
    }>;
    const geoCountries = feature(topology, topology.objects.countries);

    const proj = geoNaturalEarth1()
      .scale(178)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 16]);

    const pathGen = geoPath(proj);
    const grat = pathGen(geoGraticule10()) ?? '';

    return {
      countries: geoCountries.features,
      projection: proj,
      pathGenerator: pathGen,
      graticulePath: grat,
    };
  }, []);

  const activeCountryIsos = useMemo(() => {
    return new Set(visibleItems.map((item) => item.countryIso));
  }, [visibleItems]);

  const resolvedPins = useMemo(() => {
    const raw = visibleItems
      .map((item) => {
        const pt = projection(item.coordinates);
        if (!pt) return null;
        return { id: item.id, x: pt[0], y: pt[1] };
      })
      .filter((p): p is { id: string; x: number; y: number } => p !== null);

    return resolvePinCollisions(raw, 30, {
      minX: 28,
      maxX: MAP_WIDTH - 28,
      minY: 28,
      maxY: MAP_HEIGHT - 28,
    });
  }, [visibleItems, projection]);

  const pinById = useMemo(() => {
    return new Map(resolvedPins.map((p) => [p.id, p]));
  }, [resolvedPins]);

  const hoveredItem = useMemo(
    () => visibleItems.find((i) => i.id === hoveredItemId) ?? null,
    [visibleItems, hoveredItemId]
  );

  const selectedItem = useMemo(
    () => visibleItems.find((i) => i.id === selectedItemId) ?? null,
    [visibleItems, selectedItemId]
  );

  const activeCalloutItem = hoveredItem ?? selectedItem;

  const uniqueCountries = useMemo(() => {
    return Array.from(new Set(visibleItems.map((i) => i.country))).sort();
  }, [visibleItems]);

  const withheldCount = totalCatalogCount - visibleItems.length;

  return (
    <section
      aria-label="Global Research Origin Map"
      className="bg-[#0B1526] text-slate-100 rounded-lg border border-slate-800 overflow-hidden flex flex-col"
    >
      {/* Map Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800/90 bg-[#0E1A2F]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Globe2 className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-white tracking-tight truncate">
            Global Research Origin Map
          </h2>
          <span className="text-xs text-slate-400 tabular-nums whitespace-nowrap hidden sm:inline">
            {visibleItems.length} signals · {uniqueCountries.length} countries
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {convergenceLinks.length > 0 && (
            <button
              type="button"
              onClick={() => setShowConvergence((prev) => !prev)}
              aria-pressed={showConvergence}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showConvergence
                  ? 'bg-sky-500/15 text-sky-200 border-sky-400/40 hover:bg-sky-500/25'
                  : 'bg-slate-800/70 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              Convergence Arcs ({convergenceLinks.length})
            </button>
          )}

          {selectedCountry !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCountry('all')}
              className="px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Clear Country: {selectedCountry}
            </button>
          )}
        </div>
      </div>

      {/* Cartographic Viewport */}
      <div
        className="relative w-full aspect-[2/1] bg-[#0B1526] select-none overflow-hidden"
        data-testid="world-map-stage"
      >
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="w-full h-full block"
          role="img"
          aria-label="World map showing countries of origin for accessible research breakthroughs"
        >
          {/* Subtle ocean graticule */}
          <path
            d={graticulePath}
            fill="none"
            stroke="#162640"
            strokeWidth={0.6}
          />

          {/* World landmasses */}
          <g>
            {countries.map((geo) => {
              const iso = String(geo.id ?? '').padStart(3, '0');
              const isActiveCountry = activeCountryIsos.has(iso);
              const isFocusedCountry =
                selectedItem?.countryIso === iso ||
                (selectedCountry !== 'all' &&
                  visibleItems.some(
                    (i) => i.country === selectedCountry && i.countryIso === iso
                  ));

              const d = pathGenerator(geo) ?? '';
              return (
                <path
                  key={geo.id ?? geo.properties?.name}
                  d={d}
                  fill={
                    isFocusedCountry
                      ? '#2E4F7A'
                      : isActiveCountry
                      ? '#203656'
                      : '#152338'
                  }
                  stroke={isFocusedCountry ? '#60A5FA' : '#253954'}
                  strokeWidth={isFocusedCountry ? 1.1 : 0.6}
                  className="transition-colors duration-200"
                />
              );
            })}
          </g>

          {/* Leader lines from displaced pins back to exact origin coordinate */}
          <g>
            {resolvedPins.map((pin) => {
              const displaced = Math.hypot(
                pin.x - pin.originX,
                pin.y - pin.originY
              );
              if (displaced < 4) return null;
              return (
                <g key={`leader-${pin.id}`}>
                  <line
                    x1={pin.originX}
                    y1={pin.originY}
                    x2={pin.x}
                    y2={pin.y}
                    stroke="#64748B"
                    strokeWidth={0.9}
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={pin.originX}
                    cy={pin.originY}
                    r={2.2}
                    fill="#94A3B8"
                  />
                </g>
              );
            })}
          </g>

          {/* Cross-domain convergence geodesic curves (S-EXERCISE / TS-EXERCISE) */}
          {showConvergence && convergenceLinks.length > 0 && (
            <g>
              {convergenceLinks.map((link) => {
                const fromPin = pinById.get(link.fromItemId);
                const toPin = pinById.get(link.toItemId);
                if (!fromPin || !toPin) return null;

                const midX = (fromPin.x + toPin.x) / 2;
                const midY = Math.min(fromPin.y, toPin.y) - 48;
                const isSelectedArc =
                  selectedItemId === link.fromItemId ||
                  selectedItemId === link.toItemId;

                return (
                  <path
                    key={link.id}
                    d={`M ${fromPin.x} ${fromPin.y} Q ${midX} ${Math.max(
                      16,
                      midY
                    )} ${toPin.x} ${toPin.y}`}
                    fill="none"
                    stroke={
                      link.minClearance === 'TS-EXERCISE' ? '#F87171' : '#FBBF24'
                    }
                    strokeOpacity={isSelectedArc ? 0.9 : 0.45}
                    strokeWidth={isSelectedArc ? 2 : 1.3}
                    strokeDasharray="5 4"
                  />
                );
              })}
            </g>
          )}
        </svg>

        {/* Interactive accessible HTML marker buttons layered precisely over projected coordinates */}
        {visibleItems.map((item) => {
          const pin = pinById.get(item.id);
          if (!pin) return null;

          const leftPct = (pin.x / MAP_WIDTH) * 100;
          const topPct = (pin.y / MAP_HEIGHT) * 100;
          const isSelected = selectedItemId === item.id;
          const isHovered = hoveredItemId === item.id;
          const style = CLASSIFICATION_STYLES[item.classification];

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              onMouseEnter={() => setHoveredItemId(item.id)}
              onMouseLeave={() => setHoveredItemId(null)}
              onFocus={() => setHoveredItemId(item.id)}
              onBlur={() => setHoveredItemId(null)}
              aria-label={`${item.country} — ${item.title} (${item.classification})`}
              aria-pressed={isSelected}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border-2 transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1526] ${
                style.pinBg
              } ${
                isSelected
                  ? 'w-8 h-8 border-white scale-115 z-30 shadow-lg'
                  : isHovered
                  ? 'w-7 h-7 border-white scale-110 z-20 shadow-md'
                  : `w-6 h-6 ${style.pinBorder} z-10 hover:scale-110`
              }`}
            >
              <DomainIcon
                domainId={item.domainId}
                className={isSelected ? 'w-4 h-4' : 'w-3.5 h-3.5'}
              />
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-sm bg-[#0E1A2F]/95 border border-sky-400/70 text-[10px] font-mono font-medium text-sky-100 whitespace-nowrap shadow"
                >
                  {item.country}
                </span>
              )}
            </button>
          );
        })}

        {/* Floating Bottom-Left Active Pin Callout */}
        {activeCalloutItem && (
          <div className="hidden sm:flex flex-col gap-1 absolute bottom-3 left-3 max-w-sm bg-[#0E1A2F]/95 border border-slate-700/90 rounded-md px-3.5 py-2.5 shadow-lg backdrop-blur-sm pointer-events-auto z-30">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-sky-300 truncate">
                {activeCalloutItem.city}, {activeCalloutItem.country}
              </span>
              <ClassificationStamp level={activeCalloutItem.classification} />
            </div>
            <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
              {activeCalloutItem.title}
            </p>
            <div className="flex items-center justify-between gap-3 pt-0.5 text-[11px] text-slate-400">
              <span className="truncate">
                {domainNameById[activeCalloutItem.domainId]}
              </span>
              <button
                type="button"
                onClick={() => onSelectCountry(activeCalloutItem.country)}
                className="text-sky-300 hover:text-sky-200 font-medium whitespace-nowrap shrink-0 cursor-pointer underline underline-offset-2"
              >
                Filter {activeCalloutItem.country}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Map Legend & Clearance Scope Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 bg-[#0E1A2F] border-t border-slate-800/90 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500 border border-slate-300" aria-hidden="true" />
            OFFICIAL
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-blue-200" aria-hidden="true" />
            OFFICIAL-SENSITIVE
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600 border border-amber-200" aria-hidden="true" />
            S-EXERCISE
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 border border-red-200" aria-hidden="true" />
            TS-EXERCISE
          </span>
        </div>

        <p className="text-slate-400 font-mono text-[11px] tabular-nums">
          {withheldCount > 0
            ? `${withheldCount} classified map signals withheld at ${userClearance} clearance`
            : `All ${totalCatalogCount} global signals visible at ${userClearance}`}
        </p>
      </div>
    </section>
  );
};
