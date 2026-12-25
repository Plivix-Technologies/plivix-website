import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowReloadHorizontalIcon,
  ArrowRight02Icon,
  ArrowUp02Icon,
  ArrowUpRight01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  ComputerIcon,
  DashboardSquare01Icon,
  Globe02Icon,
  Home01Icon,
  Layers01Icon,
  Mail01Icon,
  Moon02Icon,
  PlusSignIcon,
  QuoteUpIcon,
  SmartPhone01Icon,
  Sun03Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

/**
 * Every icon of the public site, from the free Hugeicons set (the one all
 * Plivix apps use). Import icons from here, not from the package. Size and
 * colour come from the className, as before.
 */
const make = (icon) =>
  function SiteIcon({ strokeWidth = 1.5, ...props }) {
    return <HugeiconsIcon icon={icon} strokeWidth={strokeWidth} {...props} />;
  };

export const Apps = make(DashboardSquare01Icon);
export const ArrowRight = make(ArrowRight02Icon);
export const ArrowUp = make(ArrowUp02Icon);
export const ArrowUpRight = make(ArrowUpRight01Icon);
export const Briefcase = make(Briefcase01Icon);
export const Check = make(Tick02Icon);
export const ChevronDown = make(ArrowDown01Icon);
export const Globe = make(Globe02Icon);
export const House = make(Home01Icon);
export const Layers = make(Layers01Icon);
export const Mail = make(Mail01Icon);
export const Monitor = make(ComputerIcon);
export const Moon = make(Moon02Icon);
export const Plus = make(PlusSignIcon);
export const Quote = make(QuoteUpIcon);
export const RotateCcw = make(ArrowReloadHorizontalIcon);
export const SmartPhone = make(SmartPhone01Icon);
export const Sun = make(Sun03Icon);
export const X = make(Cancel01Icon);
