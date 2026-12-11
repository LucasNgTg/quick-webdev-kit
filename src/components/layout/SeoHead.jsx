import React, { useEffect } from 'react';
import { APP_CONFIG } from '../../config/appConfig';

export const SeoHead = ({ title, description = APP_CONFIG.description }) => {
  useEffect(() => {
    document.title = `${title} | ${APP_CONFIG.projectName}`;
    
    const setMeta = (attr, key, content) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', `${title} | ${APP_CONFIG.projectName}`);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', APP_CONFIG.ogImage);
    setMeta('property', 'og:type', 'website');
  }, [title, description]);

  return null;
};
