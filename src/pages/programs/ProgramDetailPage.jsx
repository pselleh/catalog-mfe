import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Spinner } from '@openedx/paragon';
import ProgramDetailView from '../../components/detail/ProgramDetailView';
import HubspotWaitlistModal from '../../components/waitlist/HubspotWaitlistModal';
import { useProgramDetail } from '../../hooks/useProgramDetail';
import { useWaitlist } from '../../hooks/useWaitlist';

export default function ProgramDetailPage() {
  const { programUuid } = useParams();
  const { program, loading, error } = useProgramDetail(programUuid);
  const { open, openWaitlist, closeWaitlist, onSubmitted } = useWaitlist(program?.hubspotContext);

  if (loading) {
    return (
      <main className="cba-catalog-page">
        <nav className="cba-catalog-page__breadcrumb">
          <Link to="/programs">← All programs</Link>
        </nav>
        <div className="cba-catalog-page__loading" aria-busy="true">
          <Spinner animation="border" screenReaderText="Loading program" />
        </div>
      </main>
    );
  }

  if (error || !program) {
    return (
      <main className="cba-catalog-page">
        <nav className="cba-catalog-page__breadcrumb">
          <Link to="/programs">← All programs</Link>
        </nav>
        <p className="cba-catalog-page__empty" role="alert">
          Unable to load this program.
        </p>
      </main>
    );
  }

  return (
    <>
      <ProgramDetailView program={program} onWaitlist={() => openWaitlist(program.hubspotContext)} />
      <HubspotWaitlistModal
        isOpen={open}
        onClose={closeWaitlist}
        onSubmitted={onSubmitted}
        hubspotContext={program.hubspotContext}
      />
    </>
  );
}
