import * as React from "react";

/**
 * Linkkikomponentti paketin komponenteille (ListRow, SelectableTile).
 *
 * Paketti ei riipu reitittimestä. Oletuksena linkki on tavallinen <a>.
 * Sovellus antaa oman reititinlinkkinsä kerran juuressa:
 *
 *   // react-router (rascal-ai)
 *   const RouterLink = React.forwardRef<HTMLAnchorElement, RascalLinkProps>(
 *     ({ href, ...p }, ref) => <Link ref={ref} to={href} {...p} />,
 *   );
 *   <RascalLinkProvider component={RouterLink}>…</RascalLinkProvider>
 *
 *   // Next.js (rascal-crm, rascal-pages): next/link ottaa href-propin suoraan
 *   <RascalLinkProvider component={NextLink}>…</RascalLinkProvider>
 */
export type RascalLinkProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & { href: string; ref?: React.Ref<HTMLAnchorElement> };

export type RascalLinkComponent = React.ElementType<RascalLinkProps>;

const LinkContext = React.createContext<RascalLinkComponent>("a");

export function RascalLinkProvider({
  component,
  children,
}: {
  component: RascalLinkComponent;
  children: React.ReactNode;
}) {
  return (
    <LinkContext.Provider value={component}>{children}</LinkContext.Provider>
  );
}

export function useRascalLink(): RascalLinkComponent {
  return React.useContext(LinkContext);
}
