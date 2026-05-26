/**
 * Map API/mock tile to EntityCard props (legacy list layout).
 * @param {object} course
 */
export function courseToEntityCard(course) {
  const pacingLabel =
    course.pacingType === 'self_paced' ? 'Self-paced' : 'Instructor-led';
  return {
    id: course.key,
    badge: 'Course',
    title: course.title,
    description: course.shortDescription || '',
    meta: [pacingLabel, course.durationText, course.availabilityText].filter(Boolean),
    priceLabel: course.priceText || '',
    imageUrl: course.imageUrl,
    tags: course.tags || [],
  };
}

/**
 * @param {object} program
 */
export function programToEntityCard(program) {
  return {
    id: program.uuid,
    badge: 'Program',
    title: program.title,
    description: program.subtitle || '',
    meta: [program.durationText, program.availabilityText].filter(Boolean),
    priceLabel: program.priceText || '',
    imageUrl: program.imageUrl,
    tags: program.tags || [],
  };
}

/**
 * @param {{ tags?: string[] }} item
 * @param {{ categories?: string[], formats?: string[], availability?: string[] }} filters
 */
/**
 * Merge Discovery subjects + extension topics for sidebar (deduped).
 * @param {string[]} [topics]
 * @param {string[]} [subjects]
 * @returns {string[]}
 */
export function mergeDetailTopics(topics = [], subjects = []) {
  const seen = new Set();
  return [...topics, ...subjects].filter((label) => {
    const key = label.trim();
    if (!key || seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function matchesFilterTags(item, filters = {}) {
  const tags = item.tags || [];
  const categories = filters.categories || [];
  const formats = filters.formats || [];
  const availability = filters.availability || [];

  const categoryMatch = categories.length === 0 || categories.some((tag) => tags.includes(tag));
  const formatMatch = formats.length === 0 || formats.some((tag) => tags.includes(tag));
  const availabilityMatch =
    availability.length === 0 || availability.some((tag) => tags.includes(tag));

  return categoryMatch && formatMatch && availabilityMatch;
}
