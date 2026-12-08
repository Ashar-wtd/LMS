"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  PORTFOLIO_PANEL_PARAM,
  PORTFOLIO_PANELS,
  type PortfolioPanel,
} from "@/config/learner-portfolio";

/**
 * Whether one of the portfolio's pop-ups is open, and a way to close it.
 * The address decides: see `PORTFOLIO_PANELS`. Components that use this must
 * be inside <Suspense>, because the address is only known per request.
 */
export function usePortfolioPanel(panel: PortfolioPanel) {
  const router = useRouter();
  const pathname = usePathname();
  const isOpen =
    useSearchParams().get(PORTFOLIO_PANEL_PARAM) === PORTFOLIO_PANELS[panel];

  return {
    isOpen,
    /** Takes the pop-up out of the address without moving the page. */
    close: () => router.replace(pathname, { scroll: false }),
  };
}
