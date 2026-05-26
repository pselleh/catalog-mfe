import React from 'react';
import { Link } from 'react-router-dom';
import { sanitizeHtml } from '../../utils/renderHtml';
import { mergeDetailTopics } from '../../catalog/catalogEntityHelpers';
import { formatLanguage } from '../../utils/formatLanguage';
import DetailBanner from './DetailBanner';
import DetailHeroMeta from './DetailHeroMeta';
import DetailVideoSection from './DetailVideoSection';
import DetailSection from './DetailSection';
import DetailSidebar from './DetailSidebar';
import DetailAboutSection from './DetailAboutSection';
import DetailBlocks from './DetailBlocks';
import DetailCreditHighlight from './DetailCreditHighlight';
import DetailExtendedInfoSection, { hasDetailExtendedInfo } from './DetailExtendedInfoSection';
import { buildScheduleQuickFacts, buildSidebarQuickFacts } from './detailFactsHelpers';
import SyllabusSection from './SyllabusSection';
import InstructorsSection from './InstructorsSection';

/**
 * @param {{ course: object, onWaitlist: () => void }} props
 */
export default function CourseDetailView({ course, onWaitlist }) {
  const html = sanitizeHtml(course.fullDescriptionHtml || '');
  const showWaitlist = course.waitlistEnabled && !course.isAvailable;
  const languageLabel = formatLanguage(course.language);
  const detailTopics = mergeDetailTopics(course.topics, course.subjects);
  const creditHighlight = course.credit?.creditText || null;
  const sidebarQuickFacts = buildSidebarQuickFacts(
    course.credit,
    buildScheduleQuickFacts({
      start: course.start,
      end: course.end,
      enrollmentStart: course.enrollmentStart,
      enrollmentEnd: course.enrollmentEnd,
      effort: course.effort,
    }),
  );
  const extendedInfo = {
    credit: course.credit,
    language: languageLabel,
    transcriptLanguage: course.transcriptLanguage,
    topics: detailTopics,
    prerequisites: course.prerequisites,
    references: course.references,
  };
  const showAbout =
    html ||
    course.videoUrl ||
    creditHighlight ||
    hasDetailExtendedInfo(extendedInfo);

  return (
    <main className="cba-catalog-page cba-catalog-page--detail">
      <nav className="cba-catalog-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/courses">← All courses</Link>
      </nav>

      <div className="cba-catalog-page__detail-layout">
        <div className="cba-catalog-page__detail-body">
          <DetailBanner
            title={course.title}
            subtitle={course.shortDescription}
            availabilityText={course.availabilityText}
            isAvailable={course.isAvailable}
          >
            <DetailHeroMeta
              categoryLabel={course.categoryLabel}
              deliveryMode={course.deliveryMode}
              durationText={course.durationText}
              pacingType={course.pacingType}
            />
          </DetailBanner>

          <div className="cba-catalog-page__detail-main">
            {showAbout && (
              <DetailAboutSection
                title="About this course"
                intro={
                  <>
                    <DetailVideoSection videoUrl={course.videoUrl} embedded />
                    <DetailCreditHighlight creditText={creditHighlight} />
                  </>
                }
              >
                {html && (
                  <div
                    className="cba-catalog-page__detail-html"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                )}
                <DetailExtendedInfoSection {...extendedInfo} />
              </DetailAboutSection>
            )}
            <InstructorsSection instructors={course.instructors} />
            {(course.learningOutcomes?.length > 0 || course.syllabus?.length > 0) && (
              <DetailBlocks title="Course content">
                {course.learningOutcomes?.length > 0 && (
                  <DetailSection title="What you will learn" plain>
                    <ul className="cba-catalog-page__detail-outcomes">
                      {course.learningOutcomes.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  </DetailSection>
                )}
                <SyllabusSection syllabus={course.syllabus} />
              </DetailBlocks>
            )}
          </div>
        </div>

        <DetailSidebar
          imageUrl={course.imageUrl}
          imageTitle={course.title}
          price={course.price}
          priceText={course.priceText}
          currency={course.currency}
          isAvailable={course.isAvailable}
          waitlistEnabled={course.waitlistEnabled}
          availabilityText={course.availabilityText}
          onWaitlist={showWaitlist ? onWaitlist : undefined}
          quickFacts={sidebarQuickFacts}
        />
      </div>
    </main>
  );
}
