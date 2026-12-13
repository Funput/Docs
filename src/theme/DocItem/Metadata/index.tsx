import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Metadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const {
    siteConfig,
    i18n: {currentLocale},
  } = useDocusaurusContext();
  const vi = currentLocale === 'vi';
  const {title, description, permalink, id} = metadata;
  let headline = title;
  if (/^install\/(android|ios|macos|windows)$/.test(id)) {
    const device =
      id === 'install/ios'
        ? vi
          ? 'iPhone và iPad'
          : 'iPhone and iPad'
        : title;
    headline = (vi ? 'Cài đặt trên ' : 'Installation on ') + device;
  } else if (id === 'funput-term/install/index') {
    headline = vi ? 'Cài đặt Funput Term' : 'Install Funput Term';
  } else if (id.startsWith('funput-term/install/')) {
    headline =
      (vi ? 'Cài Funput Term trên ' : 'Install Funput Term on ') + title;
  } else if (!vi && id === 'install/linux/troubleshooting') {
    headline = 'Troubleshoot Funput on Linux';
  }

  return (
    <PageMetadata
      title={headline}
      description={description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    >
      <meta property="og:type" content="article" />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline,
          description,
          inLanguage: currentLocale,
          url: new URL(permalink, siteConfig.url).href,
          author: {
            '@type': 'Organization',
            name: 'Funput',
            url: siteConfig.customFields?.websiteUrl,
          },
        }).replace(/</g, '\\u003c')}
      </script>
    </PageMetadata>
  );
}
