import React from 'react';
import { Spinner } from '@openedx/paragon';
import TranscriptTable from '../../components/transcript/TranscriptTable';
import TranscriptExportButtons from '../../components/transcript/TranscriptExportButtons';
import { useTranscript } from '../../hooks/useTranscript';

export default function TranscriptPage() {
  const { rows, loading, error } = useTranscript();

  if (loading) {
    return (
      <main className="cba-catalog-page">
        <div className="cba-catalog-page__loading" aria-busy="true">
          <Spinner animation="border" screenReaderText="Loading transcript" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="cba-catalog-page">
        <p className="cba-catalog-page__empty" role="alert">
          Unable to load transcript.
        </p>
      </main>
    );
  }

  return (
    <main className="cba-catalog-page">
      <section className="cba-catalog-page__hero">
        <h1 className="cba-catalog-page__title">Transcript</h1>
        <p className="cba-catalog-page__lead">
          Awarded CEU and PDU credits from completed courses. Download your record below.
        </p>
      </section>
      <TranscriptExportButtons />
      <TranscriptTable rows={rows} />
    </main>
  );
}
