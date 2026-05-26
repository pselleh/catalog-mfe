import {
  courseToEntityCard,
  matchesFilterTags,
  programToEntityCard,
} from '../catalog/catalogEntityHelpers';
import { buildRichCourseDetailExtras, buildRichProgramDetailExtras } from './mockDetailContent';
import { getThemeImageUrl } from '../utils/themeAssets';
import { apiUrl } from '../utils/apiBase';

export const DEFAULT_PAGE_SIZE = 15;

/**
 * Use local mock catalog until Discovery extension APIs are live.
 * Set REACT_APP_USE_MOCK_CATALOG=false when backend is ready.
 */
export function useMockCatalog() {
  return process.env.REACT_APP_USE_MOCK_CATALOG !== 'false';
}

function heroImage() {
  return getThemeImageUrl('hero-client-global-network.png');
}

function withImageUrl(item) {
  return {
    ...item,
    imageUrl: item.imageUrl || heroImage(),
  };
}

function mapCredit(credit) {
  if (!credit) {
    return null;
  }
  return {
    ceu: credit.ceu ?? credit.ceu_value ?? null,
    ceuLabel: credit.ceuLabel || credit.ceu_label || 'CEU',
    pdu: credit.pdu ?? credit.pdu_value ?? null,
    pduLabel: credit.pduLabel || credit.pdu_label || 'PDU',
    creditText: credit.creditText || credit.credit_text || null,
    accreditingBody: credit.accreditingBody || credit.accrediting_body || null,
    transcriptDisplayText: credit.transcriptDisplayText || credit.transcript_display_text || null,
  };
}

function mapHubspot(ctx, fallback) {
  if (ctx) {
    return ctx;
  }
  return fallback;
}

/** @param {object} item */
export function mapCourseTile(item) {
  const key = item.key || item.id;
  return withImageUrl({
    key,
    title: item.title,
    shortDescription: item.shortDescription || item.short_description || item.description || '',
    imageUrl: item.imageUrl || item.image_url,
    categoryLabel: item.categoryLabel || item.category_label,
    categoryIcon: item.categoryIcon || item.category_icon,
    deliveryMode: item.deliveryMode || item.delivery_mode,
    pacingType: item.pacingType || item.pacing_type || 'self_paced',
    durationText: item.durationText || item.duration_text,
    availabilityText: item.availabilityText || item.availability_text,
    effort: item.effort,
    language: item.language,
    subjects: item.subjects || [],
    price: item.price ?? null,
    priceText: item.priceText ?? item.price_text ?? null,
    currency: item.currency || 'USD',
    isAvailable: Boolean(item.isAvailable ?? item.is_available),
    waitlistEnabled: Boolean(item.waitlistEnabled ?? item.waitlist_enabled),
    credit: mapCredit(item.credit),
    hubspotContext: mapHubspot(item.hubspotContext || item.hubspot_context, {
      itemType: 'course',
      itemId: key,
      itemTitle: item.title,
      price: item.price ?? null,
      currency: item.currency || 'USD',
      source: 'catalog',
    }),
    tags: item.tags || COURSE_TAGS_BY_KEY[key] || [],
  });
}

/** @param {object} item */
export function mapProgramTile(item) {
  const uuid = item.uuid || item.id;
  return withImageUrl({
    uuid,
    title: item.title,
    subtitle: item.subtitle || item.shortDescription || item.short_description || '',
    imageUrl: item.imageUrl || item.image_url || item.card_image_url,
    categoryLabel: item.categoryLabel || item.category_label,
    categoryIcon: item.categoryIcon || item.category_icon,
    deliveryMode: item.deliveryMode || item.delivery_mode,
    durationText: item.durationText || item.duration_text,
    availabilityText: item.availabilityText || item.availability_text,
    price: item.price ?? null,
    priceText: item.priceText ?? item.price_text ?? null,
    currency: item.currency || 'USD',
    waitlistEnabled: item.waitlistEnabled !== false,
    credit: mapCredit(item.credit),
    hubspotContext: mapHubspot(item.hubspotContext || item.hubspot_context, {
      itemType: 'program',
      itemId: uuid,
      itemTitle: item.title,
      price: item.price ?? null,
      currency: item.currency || 'USD',
      source: 'catalog',
    }),
    tags: item.tags || PROGRAM_TAGS_BY_UUID[uuid] || [],
  });
}

/** @param {object} item */
export function mapCourseDetail(item) {
  const tile = mapCourseTile(item);
  return {
    ...tile,
    fullDescriptionHtml:
      item.fullDescriptionHtml || item.full_description || item.overview || '',
    videoUrl: item.videoUrl || item.video?.src || item.video_url,
    start: item.start,
    end: item.end,
    enrollmentStart: item.enrollmentStart || item.enrollment_start,
    enrollmentEnd: item.enrollmentEnd || item.enrollment_end,
    effort: item.effort,
    instructors: (item.instructors || item.staff || []).map((s) => ({
      name: s.name,
      bio: s.bio || '',
      imageUrl: s.imageUrl || s.profile_image_url || '',
    })),
    learningOutcomes: item.learningOutcomes || item.learning_outcomes || [],
    syllabus: item.syllabus || [],
    prerequisites: item.prerequisites || [],
    references: item.references || [],
    topics: item.topics || [],
    subjects: item.subjects || [],
    language: item.language,
    transcriptLanguage: item.transcriptLanguage || item.transcript_language,
    hubspotContext: mapHubspot(item.hubspotContext || item.hubspot_context, {
      itemType: 'course',
      itemId: tile.key,
      itemTitle: tile.title,
      price: tile.price,
      currency: tile.currency,
      source: 'course_detail',
    }),
  };
}

/** @param {object} item */
export function mapProgramDetail(item) {
  const tile = mapProgramTile(item);
  return {
    ...tile,
    fullDescriptionHtml:
      item.fullDescriptionHtml || item.full_description || item.description || '',
    includedCourses: (item.includedCourses || item.courses || []).map((c) => ({
      key: c.key || c.id,
      title: c.title,
      imageUrl: c.imageUrl || c.image_url,
    })),
    facilitators: (item.facilitators || item.instructors || item.staff || []).map((s) => ({
      name: s.name,
      bio: s.bio || '',
      imageUrl: s.imageUrl || s.profile_image_url || '',
    })),
    learningOutcomes: item.learningOutcomes || item.learning_outcomes || [],
    syllabus: item.syllabus || [],
    prerequisites: item.prerequisites || [],
    references: item.references || [],
    topics: item.topics || [],
    subjects: item.subjects || [],
    language: item.language,
    transcriptLanguage: item.transcriptLanguage || item.transcript_language,
    hubspotContext: mapHubspot(item.hubspotContext || item.hubspot_context, {
      itemType: 'program',
      itemId: tile.uuid,
      itemTitle: tile.title,
      price: tile.price,
      currency: tile.currency,
      source: 'program_detail',
    }),
  };
}

/** Filter tags for sidebar (legacy /courses, /programs pages). */
const COURSE_TAGS_BY_KEY = {
  'erm-foundations': ['risk', 'leadership', 'self-paced', 'current'],
  'business-continuity': ['business', 'quality', 'self-paced', 'current'],
  'governance-leadership': ['business', 'technology', 'self-paced', 'upcoming'],
  'operational-risk': ['risk', 'supply-chain', 'self-paced', 'current'],
  'crisis-communication': ['health-safety', 'business', 'self-paced', 'archived'],
  'risk-metrics-monitoring': ['technology', 'quality', 'self-paced', 'upcoming'],
  'supplier-resilience': ['supply-chain', 'risk', 'self-paced', 'current'],
  'facility-readiness': ['facility', 'health-safety', 'self-paced', 'current'],
  'leadership-under-pressure': ['business', 'leadership', 'self-paced', 'upcoming'],
  'environmental-compliance-risk': ['environmental', 'quality', 'self-paced', 'current'],
  'incident-command-essentials': ['risk', 'health-safety', 'self-paced', 'current'],
  'digital-resilience-basics': ['technology', 'business', 'self-paced', 'archived'],
};

const PROGRAM_TAGS_BY_UUID = {
  'cba-resilience-cert': ['business', 'risk', 'instructor-paced', 'current'],
  'workplace-leadership': ['business', 'quality', 'hybrid', 'current'],
  'va-accelerator': ['business', 'risk', 'instructor-paced', 'current'],
  'workplace-resilience-certificate': ['quality', 'facility', 'instructor-paced', 'current'],
  'personal-cert-track': ['business', 'technology', 'self-paced', 'upcoming'],
  'decision-excellence-program': ['business', 'risk', 'hybrid', 'current'],
  'transition-leadership-pathway': ['supply-chain', 'health-safety', 'hybrid', 'archived'],
  'organizational-continuity-program': ['facility', 'risk', 'instructor-paced', 'upcoming'],
  'enterprise-recovery-leadership': ['business', 'quality', 'hybrid', 'current'],
};

const MOCK_COURSE_TILES = [
  {
    key: 'erm-foundations',
    title: 'Enterprise Risk Management Foundations',
    shortDescription:
      'Create risk frameworks, ownership models, and mitigation plans for critical operations.',
    categoryLabel: 'RISK',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '6 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    subjects: ['Risk', 'Leadership'],
    price: 249,
    priceText: '$249',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
    credit: { ceu: 1.5, pdu: 12, creditText: '1.5 CEU / 12 PDU' },
  },
  {
    key: 'business-continuity',
    title: 'Business Continuity Planning',
    shortDescription: 'Develop business continuity playbooks, testing cycles, and incident roles.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '4 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    subjects: ['Business'],
    price: 0,
    priceText: 'FREE*',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
    credit: { ceu: 1.0, pdu: 8, creditText: '1 CEU / 8 PDU' },
  },
  {
    key: 'governance-leadership',
    title: 'Governance and Leadership for Resilience',
    shortDescription:
      'Translate strategic objectives into resilient execution and measurable decisions.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '5 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    subjects: ['Business', 'Technology'],
    price: 279,
    priceText: '$279',
    currency: 'USD',
    isAvailable: false,
    waitlistEnabled: true,
    credit: { ceu: 2.0, pdu: 14, creditText: '2 CEU / 14 PDU' },
  },
  {
    key: 'operational-risk',
    title: 'Operational Risk and Incident Response',
    shortDescription:
      'Prepare response plans and coordination patterns for high-impact disruptions.',
    categoryLabel: 'RISK',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '3 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    subjects: ['Risk'],
    price: 179,
    priceText: '$179',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'crisis-communication',
    title: 'Crisis Communication and Stakeholder Trust',
    shortDescription:
      'Maintain confidence through clear communication during incidents and recovery.',
    categoryLabel: 'HEALTH & SAFETY',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '2 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    subjects: ['Health & Safety'],
    price: 159,
    priceText: '$159',
    currency: 'USD',
    isAvailable: false,
    waitlistEnabled: true,
  },
  {
    key: 'risk-metrics-monitoring',
    title: 'Risk Metrics and Controls Monitoring',
    shortDescription: 'Track KRIs and controls health to improve decision quality.',
    categoryLabel: 'TECHNOLOGY',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '4 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 219,
    priceText: '$219',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'supplier-resilience',
    title: 'Supplier Resilience and Third-Party Risk',
    shortDescription: 'Assess vendor exposure and continuity posture for resilient supply operations.',
    categoryLabel: 'SUPPLY CHAIN',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '5 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 239,
    priceText: '$239',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'facility-readiness',
    title: 'Facility Readiness and Continuity Drills',
    shortDescription: 'Plan and execute realistic readiness drills to reduce operational downtime.',
    categoryLabel: 'FACILITY',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '3 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 189,
    priceText: '$189',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'leadership-under-pressure',
    title: 'Leadership Under Pressure',
    shortDescription: 'Build leadership habits for high-stakes response, escalation, and communication.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '6 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 299,
    priceText: '$299',
    currency: 'USD',
    isAvailable: false,
    waitlistEnabled: true,
  },
  {
    key: 'environmental-compliance-risk',
    title: 'Environmental Compliance and Risk Controls',
    shortDescription: 'Strengthen compliance processes while reducing environmental and regulatory risk.',
    categoryLabel: 'ENVIRONMENTAL',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '5 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 209,
    priceText: '$209',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'incident-command-essentials',
    title: 'Incident Command Essentials',
    shortDescription: 'Define clear command structures for faster coordination during disruptions.',
    categoryLabel: 'HEALTH & SAFETY',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '2 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 149,
    priceText: '$149',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'digital-resilience-basics',
    title: 'Digital Resilience Basics',
    shortDescription: 'Improve service reliability and recovery planning for digital operations.',
    categoryLabel: 'TECHNOLOGY',
    deliveryMode: 'ONLINE',
    pacingType: 'self_paced',
    durationText: '4 WEEKS LONG',
    availabilityText: 'AVAILABLE NOW',
    price: 169,
    priceText: '$169',
    currency: 'USD',
    isAvailable: true,
    waitlistEnabled: false,
  },
  {
    key: 'instructor-only-sample',
    title: 'Instructor-Led Sample (hidden from catalog)',
    shortDescription: 'Not self-paced — filtered out of catalog list.',
    pacingType: 'instructor_paced',
    durationText: '8 WEEKS LONG',
    isAvailable: true,
    waitlistEnabled: false,
    price: 399,
    priceText: '$399',
  },
];

const MOCK_PROGRAM_TILES = [
  {
    uuid: 'cba-resilience-cert',
    title: 'CBA Resilience Certificate',
    subtitle: 'Structured learning path focused on governance, risk, and continuity.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    durationText: '10 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1199,
    priceText: '$1,199',
    currency: 'USD',
    waitlistEnabled: true,
    credit: { ceu: 6, pdu: 30, creditText: '6 CEU / 30 PDU' },
  },
  {
    uuid: 'workplace-leadership',
    title: 'Workplace Leadership Track',
    subtitle: 'Certificate track for managers building resilient teams.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    durationText: '8 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 899,
    priceText: '$899',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'va-accelerator',
    title: 'VA Accelerator Program',
    subtitle: 'Grant-supported pathway for veterans developing resilience skills.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    durationText: '12 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 0,
    priceText: 'Grant funded',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'workplace-resilience-certificate',
    title: 'Workplace Resilience Certificate',
    subtitle: 'Team-focused program for continuity, governance, and risk discipline.',
    categoryLabel: 'QUALITY',
    deliveryMode: 'ONLINE',
    durationText: '10 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1499,
    priceText: '$1,499',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'personal-cert-track',
    title: 'Personal Certification Track',
    subtitle: 'Flexible certification journey for advancing professionals.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    durationText: '8 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 899,
    priceText: '$899',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'decision-excellence-program',
    title: 'Governance and Decision Excellence',
    subtitle: 'Decision quality, stakeholder trust, and strategic execution.',
    categoryLabel: 'RISK',
    deliveryMode: 'ONLINE',
    durationText: '9 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1199,
    priceText: '$1,199',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'transition-leadership-pathway',
    title: 'Transition-to-Leadership Pathway',
    subtitle: 'Structured transition framework for service members and employers.',
    categoryLabel: 'HEALTH & SAFETY',
    deliveryMode: 'ONLINE',
    durationText: '11 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1050,
    priceText: '$1,050',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'organizational-continuity-program',
    title: 'Organizational Continuity Program',
    subtitle: 'Build repeatable continuity capability with tested scenarios.',
    categoryLabel: 'FACILITY',
    deliveryMode: 'ONLINE',
    durationText: '14 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1790,
    priceText: '$1,790',
    currency: 'USD',
    waitlistEnabled: true,
  },
  {
    uuid: 'enterprise-recovery-leadership',
    title: 'Enterprise Recovery Leadership',
    subtitle: 'Advanced leadership pathway for enterprise recovery strategy.',
    categoryLabel: 'BUSINESS',
    deliveryMode: 'ONLINE',
    durationText: '12 WEEKS LONG',
    availabilityText: 'JOIN WAITLIST',
    price: 1650,
    priceText: '$1,650',
    currency: 'USD',
    waitlistEnabled: true,
  },
];

function buildCourseDetail(key) {
  const tile = MOCK_COURSE_TILES.find((c) => c.key === key);
  if (!tile) {
    return null;
  }
  return mapCourseDetail({
    ...tile,
    ...buildRichCourseDetailExtras(tile),
  });
}

function buildProgramDetail(uuid) {
  const tile = MOCK_PROGRAM_TILES.find((p) => p.uuid === uuid);
  if (!tile) {
    return null;
  }
  return mapProgramDetail({
    ...tile,
    ...buildRichProgramDetailExtras(tile),
  });
}

function paginate(items, page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  const count = items.length;
  const start = (page - 1) * pageSize;
  return {
    count,
    page,
    pageSize,
    results: items.slice(start, start + pageSize),
  };
}

function mockCoursesList(page, pageSize) {
  const selfPaced = MOCK_COURSE_TILES.filter((c) => c.pacingType === 'self_paced');
  return paginate(selfPaced.map(mapCourseTile), page, pageSize);
}

function mockProgramsList(page, pageSize) {
  return paginate(MOCK_PROGRAM_TILES.map(mapProgramTile), page, pageSize);
}

async function requestJson(url) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}) for ${url}`);
  }
  return res.json();
}

export async function fetchCatalogCourses(page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  if (useMockCatalog()) {
    return mockCoursesList(page, pageSize);
  }
  const url = `${apiUrl('/catalog/courses/')}?page=${page}&page_size=${pageSize}`;
  try {
    const data = await requestJson(url);
    const results = (data.results || []).map(mapCourseTile);
    if (results.length === 0) {
      return mockCoursesList(page, pageSize);
    }
    return {
      count: data.count || 0,
      page: data.page || page,
      pageSize: data.pageSize || data.page_size || pageSize,
      results,
    };
  } catch (_err) {
    return mockCoursesList(page, pageSize);
  }
}

export async function fetchCatalogPrograms(page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  if (useMockCatalog()) {
    return mockProgramsList(page, pageSize);
  }
  const url = `${apiUrl('/catalog/programs/')}?page=${page}&page_size=${pageSize}`;
  try {
    const data = await requestJson(url);
    const results = (data.results || []).map(mapProgramTile);
    if (results.length === 0) {
      return mockProgramsList(page, pageSize);
    }
    return {
      count: data.count || 0,
      page: data.page || page,
      pageSize: data.pageSize || data.page_size || pageSize,
      results,
    };
  } catch (_err) {
    return mockProgramsList(page, pageSize);
  }
}

export async function fetchCourseDetail(courseKey) {
  if (useMockCatalog()) {
    return buildCourseDetail(courseKey);
  }
  const encoded = encodeURIComponent(courseKey);
  const url = apiUrl(`/catalog/courses/${encoded}/`);
  try {
    const item = await requestJson(url);
    return mapCourseDetail(item);
  } catch (_err) {
    return buildCourseDetail(courseKey);
  }
}

export async function fetchProgramDetail(programUuid) {
  if (useMockCatalog()) {
    return buildProgramDetail(programUuid);
  }
  const url = apiUrl(`/catalog/programs/${programUuid}/`);
  try {
    const item = await requestJson(url);
    return mapProgramDetail(item);
  } catch (_err) {
    return buildProgramDetail(programUuid);
  }
}

/**
 * All courses for /courses list (client-side filters + pagination).
 * @param {{ categories?: string[], formats?: string[], availability?: string[] }} filters
 */
export async function fetchCourses(filters = {}) {
  let courses;
  if (useMockCatalog()) {
    courses = MOCK_COURSE_TILES.map(mapCourseTile);
  } else {
    const res = await fetchCatalogCourses(1, 200);
    courses = res.results || [];
  }
  return courses.filter((c) => matchesFilterTags(c, filters)).map(courseToEntityCard);
}

/**
 * All programs for /programs list.
 * @param {{ categories?: string[], formats?: string[], availability?: string[] }} filters
 */
export async function fetchPrograms(filters = {}) {
  let programs;
  if (useMockCatalog()) {
    programs = MOCK_PROGRAM_TILES.map(mapProgramTile);
  } else {
    const res = await fetchCatalogPrograms(1, 200);
    programs = res.results || [];
  }
  return programs.filter((p) => matchesFilterTags(p, filters)).map(programToEntityCard);
}
