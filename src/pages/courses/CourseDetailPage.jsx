import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Spinner } from '@openedx/paragon';
import CourseDetailView from '../../components/detail/CourseDetailView';
import HubspotWaitlistModal from '../../components/waitlist/HubspotWaitlistModal';
import { useCourseDetail } from '../../hooks/useCourseDetail';
import { useWaitlist } from '../../hooks/useWaitlist';

export default function CourseDetailPage() {
  const { courseKey } = useParams();
  const { course, loading, error } = useCourseDetail(courseKey);
  const { open, openWaitlist, closeWaitlist, onSubmitted } = useWaitlist(course?.hubspotContext);

  if (loading) {
    return (
      <main className="cba-catalog-page">
        <nav className="cba-catalog-page__breadcrumb">
          <Link to="/courses">← All courses</Link>
        </nav>
        <div className="cba-catalog-page__loading" aria-busy="true">
          <Spinner animation="border" screenReaderText="Loading course" />
        </div>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="cba-catalog-page">
        <nav className="cba-catalog-page__breadcrumb">
          <Link to="/courses">← All courses</Link>
        </nav>
        <p className="cba-catalog-page__empty" role="alert">
          Unable to load this course.
        </p>
      </main>
    );
  }

  return (
    <>
      <CourseDetailView course={course} onWaitlist={() => openWaitlist(course.hubspotContext)} />
      <HubspotWaitlistModal
        isOpen={open}
        onClose={closeWaitlist}
        onSubmitted={onSubmitted}
        hubspotContext={course.hubspotContext}
      />
    </>
  );
}
