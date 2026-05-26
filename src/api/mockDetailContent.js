/**
 * Rich HTML and detail payloads for local mock/demo.
 */

/**
 * @param {{ title: string, shortDescription: string, categoryLabel?: string }} tile
 * @returns {string}
 */
export function buildRichCourseDescriptionHtml(tile) {
  const category = tile.categoryLabel || 'Professional development';
  return `
    <h2>Course overview</h2>
    <p>${tile.shortDescription} This course is designed for practitioners who need practical tools they can apply immediately—not theory in isolation.</p>
    <h2>Who should attend</h2>
    <p>Operations leaders, risk owners, business continuity coordinators, and program managers working in ${category.toLowerCase()} environments. No prior certification is required.</p>
    <ul>
      <li>Owners of operational or enterprise risk processes</li>
      <li>Team leads responsible for continuity and incident readiness</li>
      <li>Analysts supporting governance, audit, or compliance programs</li>
    </ul>
    <h2>How you will learn</h2>
    <p>Each week combines short lessons, downloadable templates, and scenario-based exercises. You will review examples from public-sector and private-sector organizations and submit a capstone action plan for feedback.</p>
    <h2>What is included</h2>
    <ul>
      <li>Downloadable frameworks and checklists</li>
      <li>Peer discussion prompts and facilitator office hours (async)</li>
      <li>Continuing education documentation upon successful completion</li>
    </ul>
  `.trim();
}

/**
 * @param {{ title: string, subtitle?: string }} tile
 * @returns {string}
 */
export function buildRichProgramDescriptionHtml(tile) {
  const summary = tile.subtitle || tile.title;
  return `
    <h2>Program overview</h2>
    <p>${summary} Learners progress through a structured certificate pathway with facilitator support, applied exercises, and accreditation-ready outcomes.</p>
    <h2>Who this program is for</h2>
    <p>Experienced professionals building resilience capability across teams—especially those coordinating multi-course learning plans for their organization.</p>
    <h2>Program structure</h2>
    <p>You will complete sequenced modules, applied scenarios, and a capstone review. Facilitators provide feedback at key milestones so you can demonstrate competency to stakeholders.</p>
    <h2>Outcomes for your organization</h2>
    <ul>
      <li>Aligned vocabulary and governance practices across departments</li>
      <li>Documented pathways for risk, continuity, and leadership development</li>
      <li>Transcript-ready credit documentation for completed requirements</li>
    </ul>
  `.trim();
}

const ERM_SYLLABUS = [
  {
    title: 'Week 1 — Foundations',
    items: ['Risk terminology and categories', 'Stakeholder mapping', 'Context and appetite statements'],
  },
  {
    title: 'Week 2 — Frameworks',
    items: ['ISO 31000 and COSO overview', 'Risk registers and heat maps', 'Control libraries'],
  },
  {
    title: 'Week 3 — Ownership',
    items: ['Ownership models (RACI)', 'Mitigation planning', 'Escalation paths'],
  },
  {
    title: 'Week 4 — Operations',
    items: ['KRIs and monitoring', 'Incident linkage', 'Board-ready reporting'],
  },
  {
    title: 'Week 5 — Scenarios',
    items: ['Tabletop design', 'Bias and decision traps', 'After-action reviews'],
  },
  {
    title: 'Week 6 — Capstone',
    items: ['Action plan template', 'Peer review', 'Implementation roadmap'],
  },
];

const ERM_OUTCOMES = [
  'Identify common enterprise risk frameworks and when to apply them',
  'Design ownership models that clarify accountability across operations',
  'Evaluate treatment options using consistent criteria and evidence',
  'Build monitoring routines with meaningful KRIs and escalation triggers',
  'Present risk posture in language executives and boards expect',
];

const ERM_INSTRUCTORS = [
  {
    name: 'Jane Doe',
    bio: 'Former enterprise risk director with 15+ years leading operational resilience programs in regulated industries.',
    profile_image_url: '',
  },
  {
    name: 'Michael Chen',
    bio: 'Consultant and facilitator specializing in risk governance, continuity planning, and executive workshops.',
    profile_image_url: '',
  },
];

/**
 * @param {object} tile
 * @returns {object}
 */
export function buildRichCourseDetailExtras(tile) {
  const isErm = tile.key === 'erm-foundations';
  return {
    fullDescriptionHtml: isErm
      ? `${buildRichCourseDescriptionHtml(tile)}
        <h2>Enterprise risk in practice</h2>
        <p>You will leave with a draft risk framework, sample ownership matrix, and a 90-day implementation outline tailored to your organization.</p>
        <p>Organizations use this course to align operations, IT, and business teams on shared definitions before larger transformation initiatives.</p>`
      : buildRichCourseDescriptionHtml(tile),
    videoUrl: 'https://www.youtube.com/watch?v=-GybY8f-pdE',
    start: '2026-05-01T00:00:00Z',
    end: '2026-08-01T00:00:00Z',
    enrollmentStart: '2026-04-01T00:00:00Z',
    enrollmentEnd: '2026-07-15T00:00:00Z',
    effort: '2-3 hours/week',
    language: 'en',
    learningOutcomes: isErm
      ? ERM_OUTCOMES
      : [
          'Apply core concepts from this subject area',
          'Use provided templates in your workplace',
          'Document decisions using consistent risk language',
        ],
    syllabus: isErm
      ? ERM_SYLLABUS
      : [
          { title: 'Week 1 — Introduction', items: ['Core concepts', 'Key definitions', 'Course tools'] },
          { title: 'Week 2 — Application', items: ['Case exercises', 'Templates', 'Peer feedback'] },
          { title: 'Week 3 — Capstone', items: ['Action plan', 'Review', 'Next steps'] },
        ],
    prerequisites: isErm ? ['None'] : ['Familiarity with basic business operations recommended'],
    references: [
      { label: 'CBA Reference Guide', url: 'https://example.com/guide' },
      { label: 'Sample risk register (PDF)', url: 'https://example.com/risk-register' },
    ],
    topics: tile.subjects?.length ? tile.subjects : ['Business', 'Risk'],
    transcriptLanguage: 'English',
    instructors: isErm
      ? ERM_INSTRUCTORS
      : [
          {
            name: 'Alex Rivera',
            bio: 'Instructor and practitioner with experience delivering continuing education programs.',
            profile_image_url: '',
          },
        ],
    credit: {
      ...tile.credit,
      ceuLabel: 'CEU',
      pduLabel: 'PDU',
      accreditingBody: 'PMI-aligned continuing education',
      transcriptDisplayText: 'Awarded CEU and PDU upon successful completion',
      creditText: tile.credit?.creditText
        ? `${tile.credit.creditText} upon successful completion`
        : null,
    },
  };
}

/**
 * @param {object} tile
 * @returns {object}
 */
export function buildRichProgramDetailExtras(tile) {
  const isCert = tile.uuid === 'cba-resilience-cert';
  return {
    fullDescriptionHtml: buildRichProgramDescriptionHtml(tile),
    subjects: tile.subjects || ['Business', 'Risk'],
    language: 'en',
    learningOutcomes: isCert
      ? [
          'Complete a structured certificate pathway across core resilience domains',
          'Demonstrate leadership practices for crisis and continuity scenarios',
          'Apply governance and continuity practices at organizational scale',
          'Prepare documentation suitable for transcript and professional records',
        ]
      : [
          'Complete a structured certificate pathway',
          'Demonstrate resilience leadership skills',
          'Apply governance and continuity practices at scale',
        ],
    syllabus: isCert
      ? [
          { title: 'Module 1 — Foundations', items: ['Self-assessment', 'Learning plan', 'Governance basics'] },
          { title: 'Module 2 — Risk & continuity', items: ['Applied scenarios', 'Team exercises', 'Toolkits'] },
          { title: 'Module 3 — Leadership', items: ['Communication under pressure', 'Decision frameworks'] },
          { title: 'Capstone', items: ['Portfolio submission', 'Facilitator review', 'Presentation'] },
        ]
      : [
          { title: 'Module 1', items: ['Foundations', 'Self-assessment', 'Learning plan'] },
          { title: 'Module 2', items: ['Applied scenarios', 'Team exercises'] },
          { title: 'Capstone', items: ['Portfolio submission', 'Facilitator review'] },
        ],
    prerequisites: ['Professional experience recommended'],
    references: isCert
      ? [{ label: 'Program handbook', url: 'https://example.com/program-handbook' }]
      : [],
    topics: ['Business', 'Risk', 'Leadership'],
    transcriptLanguage: 'English',
    includedCourses: isCert
      ? [
          { key: 'erm-foundations', title: 'Enterprise Risk Management Foundations' },
          { key: 'business-continuity', title: 'Business Continuity Planning' },
          { key: 'governance-leadership', title: 'Governance & Leadership Essentials' },
        ]
      : [
          { key: 'erm-foundations', title: 'Enterprise Risk Management Foundations' },
          { key: 'business-continuity', title: 'Business Continuity Planning' },
        ],
    facilitators: [
      {
        name: 'Alex Rivera',
        bio: 'Program director and resilience coach with experience leading multi-course certificate pathways.',
        profile_image_url: '',
      },
      {
        name: 'Sarah Kim',
        bio: 'Facilitator focused on executive communication, continuity governance, and capstone review.',
        profile_image_url: '',
      },
    ],
    credit: {
      ...tile.credit,
      accreditingBody: 'CBA Continuing Education',
      transcriptDisplayText: 'Awarded program credit upon successful completion of all requirements',
      creditText: tile.credit?.creditText
        ? `${tile.credit.creditText} upon successful completion of all program requirements`
        : 'Certificate credit upon successful completion of all program requirements',
    },
  };
}
