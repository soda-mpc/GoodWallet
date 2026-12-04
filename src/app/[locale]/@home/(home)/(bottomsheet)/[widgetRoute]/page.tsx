import { notFound } from "next/navigation"

import { supportedLocales } from "translations"
import { AuthenticatedWidgetRoute } from "@/widgets/AuthenticatedWidgetRoute"
import { getWidgetByRoute, WIDGETS } from "@/widgets/registry"

export const dynamicParams = false

// The [locale] params are defined by [locale]/page.tsx, not a layout, so they are not passed down here: generate
// every locale × widget pair, or production builds prerender no widget routes and all of them 404.
export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    WIDGETS.map((widget) => ({ locale, widgetRoute: widget.routeSlug })),
  )
}

export default async function WidgetRoutePage({
  params,
}: {
  params: Promise<{ widgetRoute: string }>
}) {
  const { widgetRoute } = await params
  const widget = getWidgetByRoute(widgetRoute)
  if (!widget) notFound()

  return <AuthenticatedWidgetRoute widgetId={widget.widgetId} />
}
