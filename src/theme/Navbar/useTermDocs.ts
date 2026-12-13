import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function useTermDocs() {
  const {pathname} = useLocation();
  const termRoot = useBaseUrl('/docs/funput-term/');
  return pathname.startsWith(termRoot);
}
