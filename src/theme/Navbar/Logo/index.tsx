import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useThemeConfig} from '@docusaurus/theme-common';
import useTermDocs from '../useTermDocs';

export default function NavbarLogo() {
  const {navbar: {logo}} = useThemeConfig();
  const home = useBaseUrl('/');
  const src = useBaseUrl(logo?.src ?? '');
  const term = useTermDocs();

  return (
    <Link className="navbar__brand" to={home}>
      <span className="navbar__logo">
        <img src={src} alt={logo?.alt} width="138" height="46" />
      </span>
      <span className="navbar__title">/ {term ? 'Term' : 'Docs'}</span>
    </Link>
  );
}
