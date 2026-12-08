import React, { useMemo, useState } from 'react';
import {
  Download,
  GitBranch,
  Lock,
  Search,
  Shield,
  X,
} from 'lucide-react';
import {
  CONVERGENCE_LINKS,
  DomainId,
  RESEARCH_DOMAINS,
  RESEARCH_ITEMS,
  ResearchItem,
  USER_PROFILES,
} from './data/researchData';
import {
  canAccessClassification,
  filterResearchForUser,
  getDomainAccessSummaries,
  getVisibleConvergenceLinks,
} from './utils/clearance';
import {
  CLASSIFICATION_STYLES,
  ClassificationStamp,
  DomainIcon,
} from './components/ClassificationStamp';
import { WorldResearchMap } from './components/WorldResearchMap';
import { SignalDossierPanel } from './components/SignalDossierPanel';
import { ResearchSummaryCard } from './components/ResearchSummaryCard';

export default function App() {
  const [activeUserId, setActiveUserId] = useState<string>(USER_PROFILES[0].id);
  const [selectedDomainId, setSelectedDomainId] = useState<DomainId | 'all'>('all');
  const [selectedCountry, setSelectedCountry] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    RESEARCH_ITEMS[0].id
  );
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const activeUser = useMemo(
    () => USER_PROFILES.find((u) => u.id === activeUserId) ?? USER_PROFILES[0],
    [activeUserId]
  );

  // All research items cleared for this user (for map & counts)
  const clearanceItems = useMemo(
    () =>
      filterResearchForUser(RESEARCH_ITEMS, activeUser, {
        domainId: 'all',
        country: 'all',
        searchQuery: '',
      }),
    [activeUser]
  );

  // Filtered items matching active domain, country, and search query
  const filteredItems = useMemo(
    () =>
      filterResearchForUser(RESEARCH_ITEMS, activeUser, {
        domainId: selectedDomainId,
        country: selectedCountry,
        searchQuery,
      }),
    [activeUser, selectedDomainId, selectedCountry, searchQuery]
  );

  const domainSummaries = useMemo(
    () => getDomainAccessSummaries(RESEARCH_DOMAINS, RESEARCH_ITEMS, activeUser),
    [activeUser]
  );

  const unlockedDomainCount = useMemo(
    () => domainSummaries.filter((d) => d.accessible).length,
    [domainSummaries]
  );

  const visibleConvergenceLinks = useMemo(
    () =>
      getVisibleConvergenceLinks(
        CONVERGENCE_LINKS,
        filteredItems,
        activeUser.clearance
      ),
    [filteredItems, activeUser.clearance]
  );

  const selectedItem = useMemo(() => {
    const inFiltered = filteredItems.find((i) => i.id === selectedItemId);
    if (inFiltered) return inFiltered;
    const inCleared = clearanceItems.find((i) => i.id === selectedItemId);
    if (inCleared) return inCleared;
    return filteredItems[0] ?? clearanceItems[0] ?? null;
  }, [filteredItems, clearanceItems, selectedItemId]);

  const handleSwitchUser = (userId: string) => {
    const nextUser = USER_PROFILES.find((u) => u.id === userId);
    if (!nextUser) return;

    setActiveUserId(userId);
    setLockedNotice(null);

    // If current selected domain is no longer cleared for the new user, reset to 'all'
    if (selectedDomainId !== 'all') {
      const domain = RESEARCH_DOMAINS.find((d) => d.id === selectedDomainId);
      if (domain && !canAccessClassification(nextUser.clearance, domain.classification)) {
        setSelectedDomainId('all');
      }
    }

    // Ensure selected country still has accessible items for the new user
    if (selectedCountry !== 'all') {
      const stillHasCountry = RESEARCH_ITEMS.some(
        (i) =>
          i.country === selectedCountry &&
          canAccessClassification(nextUser.clearance, i.classification)
      );
      if (!stillHasCountry) {
        setSelectedCountry('all');
      }
    }
  };

  const handleSelectDomain = (domainId: DomainId | 'all') => {
    if (domainId === 'all') {
      setSelectedDomainId('all');
      setLockedNotice(null);
      return;
    }

    const domain = RESEARCH_DOMAINS.find((d) => d.id === domainId);
    if (!domain) return;

    if (!canAccessClassification(activeUser.clearance, domain.classification)) {
      setLockedNotice(
        `${domain.name} requires ${domain.classification} clearance. Switch to an authorised persona at the top to view this domain.`
      );
      return;
    }

    setLockedNotice(null);
    setSelectedDomainId(domainId);
  };

  const handleSelectItem = (item: ResearchItem) => {
    setSelectedItemId(item.id);
    setLockedNotice(null);
  };

  const handleExportBulletin = () => {
    const lines = [
      `DSTL HORIZON — SIMULATED DAILY RESEARCH BULLETIN`,
      `Prepared for: ${activeUser.name} (${activeUser.role})`,
      `Maximum Classification Included: ${activeUser.clearance}`,
      `Accessible Signals Included: ${filteredItems.length}`,
      `Notice: Simulated hackathon exercise data only.`,
      '',
      ...filteredItems.flatMap((item, idx) => [
        `${idx + 1}. [${item.classification}] ${item.title}`,
        `   Origin: ${item.city}, ${item.country} (${item.institution})`,
        `   Ref: ${item.sourceRef} | TRL ${item.trl} | PHIA: ${item.phiaLikelihood}`,
        `   Summary: ${item.summary}`,
        `   Dual-Use Indicator: ${item.dualUseIndicator}`,
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dstl-horizon-bulletin-${activeUser.clearance.toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const availableCountries = useMemo(() => {
    return Array.from(new Set(clearanceItems.map((i) => i.country))).sort();
  }, [clearanceItems]);

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 flex flex-col">
      {/* Top Bar with Brand, Prominent User Selector Buttons, and Bulletin Export */}
      <header className="bg-white border-b border-slate-200 lg:sticky lg:top-0 z-40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center justify-between lg:justify-start gap-3 shrink-0">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setSelectedDomainId('all');
                setSelectedCountry('all');
                setSearchQuery('');
              }}
              className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
            >
              DSTL Horizon
            </a>

            <button
              type="button"
              onClick={handleExportBulletin}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export Bulletin
            </button>
          </div>

          {/* Zone 2: Simulated User / Clearance Selector Buttons */}
          <nav
            aria-label="Simulated User Clearance Selector"
            className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto"
          >
            {USER_PROFILES.map((user) => {
              const isActive = user.id === activeUser.id;
              const style = CLASSIFICATION_STYLES[user.clearance];

              return (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => handleSwitchUser(user.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm ring-1 ring-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <span>{user.shortName}</span>
                  <span
                    className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-sm ${style.solid}`}
                  >
                    {user.clearance}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportBulletin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export Bulletin
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="top" className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1 space-y-6">
        {/* Active Persona & Simulated Clearance Context Strip */}
        <section
          aria-label="Active Scientist Clearance Overview"
          className="bg-white rounded-lg border border-slate-200 px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
                {activeUser.name}
              </h1>
              <ClassificationStamp level={activeUser.clearance} size="md" />
              <span className="text-xs text-slate-500">
                {activeUser.role} · {activeUser.division}
              </span>
            </div>
            <p className="text-sm text-slate-600">{activeUser.accessSummary}</p>
          </div>

          <div className="flex items-center gap-6 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
            <div>
              <div className="text-xs text-slate-500">Accessible Domains</div>
              <div className="text-base font-mono font-semibold text-slate-900 tabular-nums">
                {unlockedDomainCount} / {RESEARCH_DOMAINS.length}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <div className="text-xs text-slate-500">Visible Signals</div>
              <div
                className="text-base font-mono font-semibold text-slate-900 tabular-nums"
                data-testid="visible-signal-count"
              >
                {clearanceItems.length} / {RESEARCH_ITEMS.length}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
            <div className="hidden sm:block">
              <div className="text-xs text-slate-500">Exercise Mode</div>
              <div className="text-xs font-mono font-medium text-slate-700">
                Simulated OSINT Mockup
              </div>
            </div>
          </div>
        </section>

        {/* Hero Visual Anchor: Global Map (8 cols) + Selected Dossier Inspector (4 cols) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="xl:col-span-8 flex flex-col gap-4">
            <WorldResearchMap
              visibleItems={filteredItems}
              totalCatalogCount={RESEARCH_ITEMS.length}
              userClearance={activeUser.clearance}
              selectedItemId={selectedItem?.id ?? null}
              selectedCountry={selectedCountry}
              convergenceLinks={visibleConvergenceLinks}
              onSelectItem={handleSelectItem}
              onSelectCountry={(country) => setSelectedCountry(country)}
            />

            {/* Convergence Alerts Strip (Unlocked at S-EXERCISE / TS-EXERCISE, locked notice below) */}
            {visibleConvergenceLinks.length > 0 ? (
              <section
                aria-label="Cross-Domain Convergence Indicators"
                className="bg-white rounded-lg border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-amber-700" aria-hidden="true" />
                    <h2 className="text-sm font-semibold text-slate-900">
                      Cross-Domain Convergence Alerts
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {visibleConvergenceLinks.length} active links visible
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {visibleConvergenceLinks.map((link) => {
                    const fromItem = RESEARCH_ITEMS.find(
                      (i) => i.id === link.fromItemId
                    );
                    const toItem = RESEARCH_ITEMS.find((i) => i.id === link.toItemId);

                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => {
                          if (toItem) handleSelectItem(toItem);
                        }}
                        className="text-left p-3 rounded-md border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors flex flex-col gap-1.5 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[11px] font-mono text-slate-500">
                            {fromItem?.country} → {toItem?.country}
                          </span>
                          <ClassificationStamp level={link.minClearance} />
                        </div>
                        <div className="text-xs font-semibold text-slate-900 leading-snug">
                          {link.title}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {link.rationale}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <section
                aria-label="Cross-Domain Convergence Access Notice"
                className="bg-white rounded-lg border border-slate-200 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start sm:items-center gap-2.5">
                  <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                  <div>
                    <h2 className="text-xs font-semibold text-slate-800">
                      Cross-Domain Convergence Alerts Withheld
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Global multi-domain threat links require S-EXERCISE or TS-EXERCISE clearance.
                    </p>
                  </div>
                </div>
                <ClassificationStamp level="S-EXERCISE" variant="subtle" />
              </section>
            )}
          </div>

          <div className="xl:col-span-4 xl:max-h-[710px]">
            <SignalDossierPanel
              item={selectedItem}
              userClearance={activeUser.clearance}
              onFilterCountry={(country) => setSelectedCountry(country)}
            />
          </div>
        </div>

        {/* Lower Section: 10 Research Categories Rail + Daily Research Summaries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Rail: 10 Research Categories with Clearance Locks */}
          <aside
            aria-label="Research Categories"
            className="lg:col-span-3 bg-white rounded-lg border border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Research Domains
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {unlockedDomainCount}/10
              </span>
            </div>

            <div className="p-2 space-y-1">
              <button
                type="button"
                onClick={() => handleSelectDomain('all')}
                aria-pressed={selectedDomainId === 'all'}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedDomainId === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  All Accessible Domains
                </span>
                <span className="font-mono tabular-nums">{clearanceItems.length}</span>
              </button>

              {domainSummaries.map(({ domain, accessible, itemCount }) => {
                const isSelected = selectedDomainId === domain.id;

                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => handleSelectDomain(domain.id)}
                    aria-pressed={isSelected}
                    aria-label={
                      accessible
                        ? `${domain.name}, ${domain.classification}, ${itemCount} items`
                        : `${domain.name}, locked, requires ${domain.classification}`
                    }
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-left transition-colors cursor-pointer ${
                      !accessible
                        ? 'text-slate-400 bg-slate-50/60 hover:bg-slate-100/80'
                        : isSelected
                        ? 'bg-blue-50 text-blue-950 ring-1 ring-blue-300'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {accessible ? (
                        <DomainIcon
                          domainId={domain.id}
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-blue-700' : 'text-slate-500'
                          }`}
                        />
                      ) : (
                        <Lock
                          className="w-3.5 h-3.5 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">
                          {domain.name}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 truncate">
                          {accessible
                            ? domain.classification
                            : `Locked · ${domain.classification}`}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-xs tabular-nums shrink-0">
                      {accessible ? itemCount : '—'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Area: Daily Research Summaries Feed */}
          <section
            aria-label="Daily Research Summaries"
            className="lg:col-span-9 space-y-4"
          >
            {/* Feed Toolbar */}
            <div className="bg-white rounded-lg border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Daily Research Summaries
                </h2>
                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                  Showing {filteredItems.length} of {clearanceItems.length}{' '}
                  cleared briefings
                  {selectedDomainId !== 'all' &&
                    ` in ${
                      RESEARCH_DOMAINS.find((d) => d.id === selectedDomainId)?.name
                    }`}
                  {selectedCountry !== 'all' && ` from ${selectedCountry}`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Country Select Filter */}
                <label className="sr-only" htmlFor="country-filter">
                  Filter by country
                </label>
                <select
                  id="country-filter"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="all">All Countries ({availableCountries.length})</option>
                  {availableCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>

                {/* Search Input */}
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label className="sr-only" htmlFor="research-search">
                    Search research summaries
                  </label>
                  <input
                    id="research-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search papers, labs, countries..."
                    className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 w-56 sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Inline Restricted Access Notice when user clicks a locked domain */}
            {lockedNotice && (
              <div
                role="status"
                className="bg-amber-50 border border-amber-300 text-amber-950 rounded-lg px-4 py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>{lockedNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLockedNotice(null)}
                  aria-label="Dismiss clearance notice"
                  className="p-1 hover:bg-amber-100 rounded cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Summaries Grid or Empty State */}
            {filteredItems.length > 0 ? (
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                data-testid="research-grid"
              >
                {filteredItems.map((item) => (
                  <ResearchSummaryCard
                    key={item.id}
                    item={item}
                    isSelected={selectedItem?.id === item.id}
                    onSelect={handleSelectItem}
                    onFilterCountry={(country) => setSelectedCountry(country)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-slate-200 p-10 text-center space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  No matching research summaries
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  No cleared research signals match your current domain, country, or
                  search filters. Reset filters or switch to a higher-clearance
                  persona at the top.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomainId('all');
                    setSelectedCountry('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            DSTL Horizon — AI Hackathon Concept Mockup (Simulated Exercise Data Only)
          </span>
          <span>
            Security markings (OFFICIAL, OFFICIAL-SENSITIVE, S-EXERCISE, TS-EXERCISE) are simulated for prototype demonstration.
          </span>
        </div>
      </footer>
    </div>
  );
}
