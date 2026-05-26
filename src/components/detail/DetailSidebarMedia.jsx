import React, { useState } from 'react';
import { getThemeImageUrl } from '../../utils/themeAssets';

/**
 * @param {{ imageUrl?: string, title: string }} props
 */
export default function DetailSidebarMedia({ imageUrl, title }) {
  const [imgSrc, setImgSrc] = useState(imageUrl || getThemeImageUrl('no_course_image.png'));

  return (
    <div className="cba-catalog-page__detail-sidebar-media">
      <img
        src={imgSrc}
        alt={title}
        loading="eager"
        decoding="async"
        onError={() => setImgSrc(getThemeImageUrl('no_course_image.png'))}
      />
    </div>
  );
}
