import React from 'react';

const HERO_TAG_LIMIT = 4;

/**
 * Hero meta pills (max 4): category, pacing, duration, delivery.
 * @param {{
 *   categoryLabel?: string,
 *   deliveryMode?: string,
 *   durationText?: string,
 *   pacingType?: string,
 * }} props
 */
export default function DetailHeroMeta({
  categoryLabel,
  deliveryMode,
  durationText,
  pacingType,
}) {
  const pacingLabel =
    pacingType === 'self_paced'
      ? 'Self-paced'
      : pacingType === 'instructor_paced'
        ? 'Instructor-led'
        : pacingType
          ? pacingType.replace(/_/g, ' ')
          : null;

  const chips = [categoryLabel, pacingLabel, durationText, deliveryMode]
    .filter(Boolean)
    .slice(0, HERO_TAG_LIMIT);

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="cba-catalog-page__meta cba-catalog-page__detail-meta">
      {chips.map((chip, index) => (
        <span key={`${chip}-${index}`} className="cba-catalog-page__meta-item">
          {chip}
        </span>
      ))}
    </div>
  );
}
