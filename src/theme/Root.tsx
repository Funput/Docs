import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {SearchProvider} from './SearchBar';

export default function Root({children}: {children: ReactNode}) {
  const {
    siteConfig,
    i18n: {currentLocale},
  } = useDocusaurusContext();
  const {pathname} = useLocation();
  const card = siteConfig.url + '/img/docs-card-' + currentLocale + '.png';
  const home = siteConfig.baseUrl;
  const path = pathname.replace(/\/$/, '');
  return (
    <SearchProvider>
      <Head>
        <meta property="og:image" content={card} />
        <meta name="twitter:image" content={card} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        {path === home + 'search' && (
          <meta name="robots" content="noindex,follow" />
        )}
        {path + '/' === home && (
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Funput Docs',
              url: new URL(home, siteConfig.url).href,
              inLanguage: currentLocale,
            })}
          </script>
        )}
      </Head>
      {children}
    </SearchProvider>
  );
}
