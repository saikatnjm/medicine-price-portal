import type { Metadata } from "next";
import { initialPageMetadata, renderInitialPage } from "@/components/browse/initial-page";
import { initLocale } from "@/i18n/server";
import { parsePageSegment } from "@/lib/routes-browse";

interface InitialPagedProps {
  params: Promise<{ lang?: string; initial: string; page: string }>;
}

/**
 * Rendered per request and never stored in the ISR cache (D44): crawlers walk thousands of these
 * paths, and on Vercel every first render of an on-demand ISR path is a billed ISR write.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: InitialPagedProps): Promise<Metadata> {
  const lang = await initLocale(params);
  const { initial, page } = await params;
  return initialPageMetadata(initial, parsePageSegment(page), lang);
}

export default async function MedicinesInitialPagedPage({ params }: InitialPagedProps) {
  const lang = await initLocale(params);
  const { initial, page } = await params;
  return renderInitialPage(initial, parsePageSegment(page), lang);
}
