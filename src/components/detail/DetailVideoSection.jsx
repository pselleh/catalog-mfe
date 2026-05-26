import React from 'react';
import DetailSection from './DetailSection';

/**
 * @param {{ videoUrl?: string, embedded?: boolean }} props
 */
export default function DetailVideoSection({ videoUrl, embedded = false }) {
  if (!videoUrl) {
    return null;
  }

  const isYoutube = /youtube\.com|youtu\.be/i.test(videoUrl);
  let embedUrl = videoUrl;
  if (isYoutube) {
    const match = videoUrl.match(/(?:v=|\/)([a-zA-Z0-9_-]{11})/);
    if (match) {
      embedUrl = `https://www.youtube.com/embed/${match[1]}`;
    }
  }

  const media = isYoutube ? (
    <div className="cba-catalog-page__detail-video-frame">
      <iframe
        title="Course introduction video"
        src={embedUrl}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  ) : (
    <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="cba-catalog-page__detail-video-link">
      Watch introduction video
    </a>
  );

  if (embedded) {
    return <div className="cba-catalog-page__detail-video-embedded">{media}</div>;
  }

  return <DetailSection title="Course introduction" plain>{media}</DetailSection>;
}
