import {useEffect} from 'react';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';

export default function useMenuFocus() {
  const {shown, shouldRender, toggle} = useNavbarMobileSidebar();
  useEffect(() => {
    if (!shown || !shouldRender) return;
    const menu = document.querySelector<HTMLElement>('.navbar-sidebar');
    const trigger =
      document.querySelector<HTMLButtonElement>('.navbar__toggle');
    if (!menu) return;
    const focusFrame = requestAnimationFrame(() => {
      menu
        .querySelector<HTMLButtonElement>('.navbar-sidebar__close')
        ?.focus({preventScroll: true});
    });
    const keydown = (event: KeyboardEvent) => {
      if (document.querySelector('dialog[open]') || event.defaultPrevented)
        return;
      if (event.key === 'Escape') {
        event.preventDefault();
        toggle();
      }
      if (event.key !== 'Tab') return;
      const controls = [
        ...menu.querySelectorAll<HTMLElement>('a[href],button,[tabindex="0"]'),
      ].filter(
        (el) =>
          el.tabIndex >= 0 &&
          !el.closest('[inert],:disabled') &&
          el.getClientRects().length,
      );
      const first = controls[0],
        last = controls.at(-1);
      if (
        !menu.contains(document.activeElement) ||
        document.activeElement === (event.shiftKey ? first : last)
      ) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    document.addEventListener('keydown', keydown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', keydown);
      if (
        menu.contains(document.activeElement) ||
        document.activeElement === document.body
      )
        trigger?.focus({preventScroll: true});
    };
  }, [shown, shouldRender, toggle]);
}
