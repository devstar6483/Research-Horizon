import {
  ClassificationLevel,
  ConvergenceLink,
  DomainId,
  ResearchDomain,
  ResearchItem,
  UserProfile,
} from '../data/researchData';

export const CLEARANCE_RANK: Record<ClassificationLevel, number> = {
  OFFICIAL: 1,
  'OFFICIAL-SENSITIVE': 2,
  'S-EXERCISE': 3,
  'TS-EXERCISE': 4,
};

export function canAccessClassification(
  userClearance: ClassificationLevel,
  itemClassification: ClassificationLevel
): boolean {
  return CLEARANCE_RANK[userClearance] >= CLEARANCE_RANK[itemClassification];
}

export interface ResearchFilterOptions {
  domainId: DomainId | 'all';
  country: string | 'all';
  searchQuery: string;
}

export function filterResearchForUser(
  items: ResearchItem[],
  user: UserProfile,
  filters: ResearchFilterOptions
): ResearchItem[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (!canAccessClassification(user.clearance, item.classification)) {
      return false;
    }

    if (filters.domainId !== 'all' && item.domainId !== filters.domainId) {
      return false;
    }

    if (filters.country !== 'all' && item.country !== filters.country) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        item.title,
        item.summary,
        item.country,
        item.city,
        item.institution,
        item.sourceRef,
        item.classification,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export interface DomainAccessSummary {
  domain: ResearchDomain;
  accessible: boolean;
  itemCount: number;
}

export function getDomainAccessSummaries(
  domains: ResearchDomain[],
  items: ResearchItem[],
  user: UserProfile
): DomainAccessSummary[] {
  return domains.map((domain) => {
    const accessible = canAccessClassification(user.clearance, domain.classification);
    const itemCount = accessible
      ? items.filter(
          (item) =>
            item.domainId === domain.id &&
            canAccessClassification(user.clearance, item.classification)
        ).length
      : 0;

    return {
      domain,
      accessible,
      itemCount,
    };
  });
}

export interface VisibleTearLines {
  secretExercise: string | null;
  topSecretExercise: string | null;
  redactedSecretCount: number;
  redactedTopSecretCount: number;
}

export function getVisibleTearLines(
  item: ResearchItem,
  userClearance: ClassificationLevel
): VisibleTearLines {
  const hasSecret = Boolean(item.tearLineAssessments.secretExercise);
  const hasTopSecret = Boolean(item.tearLineAssessments.topSecretExercise);

  const canSeeSecret = canAccessClassification(userClearance, 'S-EXERCISE');
  const canSeeTopSecret = canAccessClassification(userClearance, 'TS-EXERCISE');

  return {
    secretExercise:
      hasSecret && canSeeSecret ? item.tearLineAssessments.secretExercise ?? null : null,
    topSecretExercise:
      hasTopSecret && canSeeTopSecret
        ? item.tearLineAssessments.topSecretExercise ?? null
        : null,
    redactedSecretCount: hasSecret && !canSeeSecret ? 1 : 0,
    redactedTopSecretCount: hasTopSecret && !canSeeTopSecret ? 1 : 0,
  };
}

export function getVisibleConvergenceLinks(
  links: ConvergenceLink[],
  visibleItems: ResearchItem[],
  userClearance: ClassificationLevel
): ConvergenceLink[] {
  const visibleIds = new Set(visibleItems.map((i) => i.id));
  return links.filter(
    (link) =>
      canAccessClassification(userClearance, link.minClearance) &&
      visibleIds.has(link.fromItemId) &&
      visibleIds.has(link.toItemId)
  );
}

export interface ProjectedPin {
  id: string;
  x: number;
  y: number;
  originX: number;
  originY: number;
}

/**
 * Deterministic screen-space relaxation so nearby research origins (e.g. UK / Western Europe)
 * remain clearly separated and individually clickable on the world map.
 */
export function resolvePinCollisions(
  pins: Array<{ id: string; x: number; y: number }>,
  minDistance = 24,
  bounds = { minX: 18, maxX: 942, minY: 18, maxY: 462 }
): ProjectedPin[] {
  const nodes: ProjectedPin[] = pins.map((pin) => ({
    id: pin.id,
    x: pin.x,
    y: pin.y,
    originX: pin.x,
    originY: pin.y,
  }));

  for (let iter = 0; iter < 18; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[j].x - nodes[i].x;
        const dy = nodes[j].y - nodes[i].y;
        const dist = Math.hypot(dx, dy);

        if (dist < minDistance) {
          const angle = dist > 0.001 ? Math.atan2(dy, dx) : ((i + j) * Math.PI) / 4;
          const overlap = (minDistance - dist) / 2 + 0.5;
          const pushX = Math.cos(angle) * overlap;
          const pushY = Math.sin(angle) * overlap;

          nodes[i].x = Math.min(bounds.maxX, Math.max(bounds.minX, nodes[i].x - pushX));
          nodes[i].y = Math.min(bounds.maxY, Math.max(bounds.minY, nodes[i].y - pushY));
          nodes[j].x = Math.min(bounds.maxX, Math.max(bounds.minX, nodes[j].x + pushX));
          nodes[j].y = Math.min(bounds.maxY, Math.max(bounds.minY, nodes[j].y + pushY));
        }
      }
    }
  }

  return nodes;
}
