import React from 'react';
import { Link } from 'react-router-dom';
import { sanitizeHtml } from '../../utils/renderHtml';
import { mergeDetailTopics } from '../../catalog/catalogEntityHelpers';
import { formatLanguage } from '../../utils/formatLanguage';
import DetailBanner from './DetailBanner';
import DetailHeroMeta from './DetailHeroMeta';
import DetailSection from './DetailSection';
import DetailSidebar from './DetailSidebar';
import DetailAboutSection from './DetailAboutSection';
import DetailBlocks from './DetailBlocks';
import DetailCreditHighlight from './DetailCreditHighlight';
import DetailExtendedInfoSection, { hasDetailExtendedInfo } from './DetailExtendedInfoSection';
import { buildSidebarQuickFacts } from './detailFactsHelpers';
import SyllabusSection from './SyllabusSection';
import InstructorsSection from './InstructorsSection';
import IncludedCoursesSection from './IncludedCoursesSection';

/**
 * @param {{ program: object, onWaitlist: () => void }} props
 */
export default function ProgramDetailView({ program, onWaitlist }) {
  const html = sanitizeHtml(program.fullDescriptionHtml || '');
  const languageLabel = formatLanguage(program.language);
  const detailTopics = mergeDetailTopics(program.topics, program.subjects);
  const creditHighlight = program.credit?.creditText || null;
  const sidebarQuickFacts = buildSidebarQuickFacts(program.credit);
  const extendedInfo = {
    credit: program.credit,
    language: languageLabel,
    transcriptLanguage: program.transcriptLanguage,
    topics: detailTopics,
    prerequisites: program.prerequisites,
    references: program.references,
  };
  const showAbout =
    html || creditHighlight || hasDetailExtendedInfo(extendedInfo);

  return (
    <main className="cba-catalog-page cba-catalog-page--detail">
      <nav className="cba-catalog-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/programs">← All programs</Link>
      </nav>

      <div className="cba-catalog-page__detail-layout">
        <div className="cba-catalog-page__detail-body">
          <DetailBanner
            title={program.title}
            subtitle={program.subtitle}
            availabilityText={program.availabilityText || 'JOIN WAITLIST'}
            isAvailable={false}
          >
            <DetailHeroMeta
              categoryLabel={program.categoryLabel}
              deliveryMode={program.deliveryMode}
              durationText={program.durationText}
            />
          </DetailBanner>

          <div className="cba-catalog-page__detail-main">
            {showAbout && (
              <DetailAboutSection
                title="About this program"
                intro={<DetailCreditHighlight creditText={creditHighlight} />}
              >
                {html && (
                  <div
                    className="cba-catalog-page__detail-html"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                )}
                <DetailExtendedInfoSection tableCaption="Program details" {...extendedInfo} />
              </DetailAboutSection>
            )}
            <InstructorsSection instructors={program.facilitators} title="Facilitators" />
            {(program.learningOutcomes?.length > 0 ||
              program.syllabus?.length > 0 ||
              program.includedCourses?.length > 0) && (
              <DetailBlocks title="Program content">
                {program.learningOutcomes?.length > 0 && (
                  <DetailSection title="What you will learn" plain>
                    <ul className="cba-catalog-page__detail-outcomes">
                      {program.learningOutcomes.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  </DetailSection>
                )}
                <SyllabusSection syllabus={program.syllabus} />
                <IncludedCoursesSection courses={program.includedCourses} />
              </DetailBlocks>
            )}
          </div>
        </div>

        <DetailSidebar
          imageUrl={program.imageUrl}
          imageTitle={program.title}
          price={program.price}
          priceText={program.priceText}
          currency={program.currency}
          waitlistEnabled
          availabilityText={program.availabilityText || 'JOIN WAITLIST'}
          onWaitlist={onWaitlist}
          quickFacts={sidebarQuickFacts}
        />
      </div>
    </main>
  );
}
