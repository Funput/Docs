import useIsBrowser from '@docusaurus/useIsBrowser';

function detectDevice() {
  const agent = navigator.userAgent;
  if (/Android/i.test(agent)) return 'android';
  if (
    /iPhone|iPad|iPod/i.test(agent) ||
    (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1)
  )
    return 'ios';
  if (/Macintosh/i.test(agent)) return 'macos';
  if (/Windows/i.test(agent)) return 'windows';
  if (/Linux/i.test(agent)) return 'linux';
}

export default function useDevice() {
  return useIsBrowser() ? detectDevice() : undefined;
}
