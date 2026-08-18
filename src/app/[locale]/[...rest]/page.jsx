import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched paths inside a locale segment.
 *
 * Without this, Next falls through to the root app/not-found.jsx, which
 * renders outside the [locale] layout and so cannot be translated. Calling
 * notFound() here keeps the request inside the segment, so [locale]/not-found
 * renders with the right language, header and footer.
 */
export default function CatchAllNotFound() {
  notFound();
}
