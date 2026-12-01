import * as React from "react";
import { cva } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

import { cn } from "../lib/utils";

// Yhteinen huomiolaatikko (RAS-1274). Laatikko on sivun omaa pintaa, harmaa
// paneeli tai valkoinen kortti, ja sävy näkyy vain ikonissa. Ennen jokainen
// laatikko oli käsin tehty keltaisella tai punaisella taustalla, reunalla ja
// tekstillä, ja ne näyttivät väliaikaisilta.
//
// surface="muted" (oletus) kortin, modaalin tai lomakkeen sisään.
// surface="card" suoraan sivun taustalle, muiden korttien rinnalle.
// Tumma kortti (kirjautuminen): className="dark" ottaa teeman tummat värit.
//
// icon: oletuksena sävyn ikoni. Komponentti (icon={Mic}) piirretään sävyn
// värillä, valmis elementti (icon={<Loader2 className="… animate-spin" />})
// sellaisenaan, ja icon={false} piilottaa ikonin.

const TONE_ICON = {
  warning: TriangleAlert,
  error: CircleAlert,
  info: Info,
  success: CircleCheck,
  neutral: Info,
};

// --warning ja --success ovat ikoniksi liian vaaleita valkoisella, joten
// ne tummennetaan samasta sävystä. Tummalla pinnalla (className="dark",
// esim. kirjautumiskortit) sävy käytetään sellaisenaan.
const TONE_ICON_CLASS = {
  warning:
    "text-[color-mix(in_oklch,var(--warning)_75%,black)] dark:text-warning",
  error: "text-destructive",
  info: "text-info",
  success:
    "text-[color-mix(in_oklch,var(--success)_80%,black)] dark:text-success",
  neutral: "text-muted-foreground",
};

const noticeVariants = cva(
  "flex items-start rounded-card border border-border text-left",
  {
    variants: {
      surface: {
        muted: "bg-muted/60",
        card: "bg-card shadow-xs",
      },
      size: {
        default: "gap-3 px-4 py-3 text-sm",
        sm: "gap-2.5 px-3 py-2 text-body-sm leading-snug",
      },
    },
    defaultVariants: { surface: "muted", size: "default" },
  },
);

// Toiminto laatikon sisällä: pieni ääriviivanappi. Toimii <button>-, <a>- ja
// <Link>-elementillä.
const ACTION_BASE =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-field border-0 px-3 py-0 text-sm font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0";

const noticeActionClass = `${ACTION_BASE} bg-card text-foreground ring-1 ring-inset ring-border hover:bg-muted hover:text-foreground`;

// Vahvistuksen kyllä-nappi, kun vieressä on Peruuta: täytetty, jotta
// valinnat erottuvat toisistaan.
const noticePrimaryActionClass = `${ACTION_BASE} bg-foreground text-background hover:bg-foreground/85 hover:text-background`;

// Peruuttamaton poisto vahvistuksessa.
const noticeDestructiveActionClass = `${ACTION_BASE} bg-destructive text-white hover:bg-destructive/90 hover:text-white`;

export type NoticeTone = "warning" | "error" | "info" | "success" | "neutral";

export interface NoticeProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  tone?: NoticeTone;
  surface?: "muted" | "card";
  size?: "default" | "sm";
  title?: React.ReactNode;
  /** Ikonikomponentti, valmis elementti tai false (ei ikonia). */
  icon?: React.ElementType | React.ReactElement | false | null;
  action?: React.ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

function Notice({
  tone = "warning",
  surface,
  size,
  title,
  icon,
  action,
  onDismiss,
  dismissLabel = "Sulje",
  className,
  children,
  ...props
}: NoticeProps) {
  const Icon = icon === undefined ? TONE_ICON[tone] : icon;
  const hasBody =
    children !== undefined && children !== null && children !== false;

  return (
    <div
      data-slot="notice"
      data-tone={tone}
      className={cn(noticeVariants({ surface, size }), className)}
      {...props}
    >
      {React.isValidElement(Icon) ? (
        Icon
      ) : Icon ? (
        <Icon
          aria-hidden="true"
          className={cn(
            "shrink-0",
            size === "sm" ? "mt-px size-3.5" : "mt-0.5 size-4",
            TONE_ICON_CLASS[tone],
          )}
        />
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <p className="m-0 font-medium text-foreground">{title}</p>
        ) : null}
        {hasBody ? (
          <div
            className={cn(
              "min-w-0 [&_p]:m-0",
              title ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {children}
          </div>
        ) : null}
        {action ? (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
            {action}
          </div>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="-mt-0.5 -mr-1.5 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X aria-hidden="true" className="size-4 shrink-0" />
        </button>
      ) : null}
    </div>
  );
}

export {
  Notice,
  noticeActionClass,
  noticePrimaryActionClass,
  noticeDestructiveActionClass,
  noticeVariants,
};
