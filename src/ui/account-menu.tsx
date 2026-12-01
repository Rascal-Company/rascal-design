"use client";

import * as React from "react";
import { Check, ExternalLink, LoaderCircle, LogOut, Plus } from "lucide-react";

import { cn } from "../lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

/**
 * AccountMenu (RAS-1641): tilivalikko ja tuotteen vaihto, sama kaikissa
 * Rascalin sovelluksissa. Järjestys on aina sama:
 *
 *   yritys → henkilö → Hallitse tiliä → brändit → tuotteet → Kirjaudu ulos
 *
 * Kirjasto ei hae mitään. Sovellus antaa profiilin, tuotteet ja brändit
 * (`@rascal/auth`: fetchProfile, fetchProducts) ja toiminnot.
 * Uloskirjautuminen on `onSignOut` (asiakas) tai `signOutAction`
 * (Next.js:n palvelintoiminto lomakkeella).
 */
export const ACCOUNT_MANAGE_URL = "https://id.rascalai.fi/account";

export interface AccountUser {
  name?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
}

export interface AccountCompany {
  name: string;
  logoUrl?: string | null;
}

export interface AccountProduct {
  slug: string;
  name: string;
  href: string;
  icon?: React.ReactNode;
}

export interface AccountBrand {
  id: string;
  name: string;
  /** Pieni merkki, esim. "Päätili" tai "Lisäbrändi". */
  tag?: string;
  logoUrl?: string | null;
}

export interface AccountMenuLabels {
  manageAccount: string;
  brands: string;
  addBrand: string;
  products: string;
  signOut: string;
}

export const DEFAULT_ACCOUNT_MENU_LABELS: AccountMenuLabels = {
  manageAccount: "Hallitse tiliä",
  brands: "Vaihda brändiä",
  addBrand: "Lisää brändi",
  products: "Vaihda tuotetta",
  signOut: "Kirjaudu ulos",
};

export interface AccountMenuProps {
  /** Avaaja; oletus AccountAvatar. */
  children?: React.ReactNode;
  user: AccountUser;
  company?: AccountCompany | null;
  manageAccountHref?: string;
  /** "_blank" (oletus) avaa uuteen välilehteen, "_self" samaan. */
  manageAccountTarget?: "_blank" | "_self";

  products?: readonly AccountProduct[];
  currentProduct?: string;

  /** Brändin vaihto näkyy, kun brändejä on vähintään kaksi tai onAddBrand on annettu. */
  brands?: readonly AccountBrand[];
  currentBrandId?: string;
  switchingBrandId?: string | null;
  brandError?: string | null;
  onSwitchBrand?: (id: string) => void;
  onAddBrand?: () => void;

  onSignOut?: () => void;
  /** Next.js: palvelintoiminto, joka ajetaan lomakkeella. */
  signOutAction?: (formData: FormData) => void | Promise<void>;

  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
  labels?: Partial<AccountMenuLabels>;
}

function initial(text: string | null | undefined): string {
  return (text ?? "").trim().charAt(0).toUpperCase() || "?";
}

export function AccountAvatar({
  user,
  company,
  size = "md",
  className,
}: {
  user: AccountUser;
  company?: AccountCompany | null;
  size?: "sm" | "md";
  className?: string;
}) {
  const dim = size === "sm" ? "size-7" : "size-8";
  const face = user.avatarUrl ? (
    <img src={user.avatarUrl} alt="" className={cn(dim, "rounded-full object-cover")} />
  ) : (
    <span
      className={cn(
        dim,
        "inline-flex items-center justify-center rounded-full bg-muted text-body-sm font-semibold text-foreground",
      )}
    >
      {initial(user.name ?? user.email)}
    </span>
  );
  if (!company?.logoUrl) return <span className={className}>{face}</span>;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-0.5 pr-0.5 pl-2",
        className,
      )}
    >
      <img src={company.logoUrl} alt="" className="h-5 max-w-20 object-contain" />
      {face}
    </span>
  );
}

export function AccountMenu({
  children,
  user,
  company,
  manageAccountHref = ACCOUNT_MANAGE_URL,
  manageAccountTarget = "_blank",
  products = [],
  currentProduct,
  brands = [],
  currentBrandId,
  switchingBrandId,
  brandError,
  onSwitchBrand,
  onAddBrand,
  onSignOut,
  signOutAction,
  align = "end",
  side,
  labels: labelsProp,
}: AccountMenuProps) {
  const labels = { ...DEFAULT_ACCOUNT_MENU_LABELS, ...labelsProp };
  const showBrands = brands.length > 1 || (brands.length > 0 && !!onAddBrand);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        {children ?? (
          <button
            type="button"
            data-slot="button"
            aria-label={user.name ?? user.email ?? "Tili"}
            className="cursor-pointer rounded-full border-0 bg-transparent p-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <AccountAvatar user={user} company={company} />
          </button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} side={side} className="w-72">
        {company && (
          <div className="flex items-center gap-2.5 px-2 pt-2 pb-1">
            {company.logoUrl ? (
              <img src={company.logoUrl} alt="" className="h-6 max-w-24 object-contain" />
            ) : (
              <span className="inline-flex size-6 items-center justify-center rounded-sm bg-muted text-caption font-semibold">
                {initial(company.name)}
              </span>
            )}
            <span className="truncate text-body-sm font-semibold">{company.name}</span>
          </div>
        )}
        <div className="flex items-center gap-2.5 px-2 py-2">
          <AccountAvatar user={user} />
          <div className="flex min-w-0 flex-col">
            {user.name && (
              <span className="truncate text-body-sm font-medium">{user.name}</span>
            )}
            {user.email && (
              <span className="truncate text-caption text-muted-foreground">
                {user.email}
              </span>
            )}
          </div>
        </div>
        <DropdownMenuItem asChild>
          <a
            href={manageAccountHref}
            {...(manageAccountTarget === "_blank"
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <ExternalLink aria-hidden="true" />
            {labels.manageAccount}
          </a>
        </DropdownMenuItem>

        {showBrands && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-caption text-muted-foreground">
                {labels.brands}
              </DropdownMenuLabel>
              {brands.map((b) => {
                const current = b.id === currentBrandId;
                const switching = b.id === switchingBrandId;
                return (
                  <DropdownMenuItem
                    key={b.id}
                    aria-current={current ? "true" : undefined}
                    disabled={!!switchingBrandId}
                    onSelect={(e) => {
                      if (current) return;
                      e.preventDefault();
                      onSwitchBrand?.(b.id);
                    }}
                  >
                    {b.logoUrl ? (
                      <img src={b.logoUrl} alt="" className="size-5 shrink-0 rounded-sm object-contain" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-muted text-caption font-semibold"
                      >
                        {initial(b.name)}
                      </span>
                    )}
                    <span className="min-w-0 flex-1 truncate">{b.name}</span>
                    {b.tag && (
                      <span className="rounded-full bg-muted px-1.5 text-caption text-muted-foreground">
                        {b.tag}
                      </span>
                    )}
                    {switching ? (
                      <LoaderCircle aria-hidden="true" className="animate-spin" />
                    ) : current ? (
                      <Check aria-hidden="true" />
                    ) : null}
                  </DropdownMenuItem>
                );
              })}
              {onAddBrand && (
                <DropdownMenuItem onSelect={() => onAddBrand()}>
                  <Plus aria-hidden="true" />
                  {labels.addBrand}
                </DropdownMenuItem>
              )}
              {brandError && (
                <p role="alert" className="px-2 py-1 text-caption text-destructive-strong">
                  {brandError}
                </p>
              )}
            </DropdownMenuGroup>
          </>
        )}

        {products.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-caption text-muted-foreground">
                {labels.products}
              </DropdownMenuLabel>
              {products.map((p) => {
                const current = p.slug === currentProduct;
                return (
                  <DropdownMenuItem key={p.slug} asChild>
                    <a href={p.href} aria-current={current ? "page" : undefined}>
                      {p.icon}
                      <span className="min-w-0 flex-1 truncate">{p.name}</span>
                      {current && <Check aria-hidden="true" />}
                    </a>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </>
        )}

        {(onSignOut || signOutAction) && (
          <>
            <DropdownMenuSeparator />
            {signOutAction ? (
              <form action={signOutAction}>
                <DropdownMenuItem asChild>
                  <button type="submit" data-slot="button" className="w-full">
                    <LogOut aria-hidden="true" />
                    {labels.signOut}
                  </button>
                </DropdownMenuItem>
              </form>
            ) : (
              <DropdownMenuItem onSelect={() => onSignOut?.()}>
                <LogOut aria-hidden="true" />
                {labels.signOut}
              </DropdownMenuItem>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
