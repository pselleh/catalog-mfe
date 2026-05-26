import React from 'react';
import { Button } from '@openedx/paragon';
import { getTranscriptCsvUrl, getTranscriptPdfUrl } from '../../api/transcriptApi';

export default function TranscriptExportButtons() {
  return (
    <div className="cba-catalog-page__transcript-export">
      <Button as="a" variant="outline-primary" href={getTranscriptCsvUrl()} download>
        Download CSV
      </Button>
      <Button as="a" variant="outline-primary" href={getTranscriptPdfUrl()} target="_blank" rel="noopener noreferrer">
        Download PDF
      </Button>
    </div>
  );
}
